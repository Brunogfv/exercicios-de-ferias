const readline = require("node:readline");
const { Readable, Writable } = require("node:stream");

const { converterEntrada, classificar, lerNumero, main } = require("./ex001");

const PROMPT = "Digite um número (ou 'sair' para encerrar): ";

function criarEntrada(texto) {
    return Readable.from(texto === "" ? [] : [texto]);
}

function criarSaida() {
    let conteudo = "";
    const stream = new Writable({
        write(pedaco, _encoding, callback) {
            conteudo += pedaco.toString();
            callback();
        },
    });

    return { stream, texto: () => conteudo };
}

async function executarLerNumero(entrada, maxTentativas = 3) {
    const saida = criarSaida();
    const rl = readline.createInterface({
        input: criarEntrada(entrada),
        output: saida.stream,
    });

    try {
        const numero = await lerNumero(rl, maxTentativas);
        return { numero, saida: saida.texto() };
    } finally {
        rl.close();
    }
}

function capturarConsole() {
    const mensagens = [];
    jest.spyOn(console, "log").mockImplementation((...args) => {
        mensagens.push(args.join(" "));
    });
    return mensagens;
}

afterEach(() => {
    jest.restoreAllMocks();
});

describe("converterEntrada", () => {
    test.each([
        ["3", { inteiro: true, valor: 3n }],
        ["3.0", { inteiro: true, valor: 3n }],
        ["3,5", { inteiro: false, valor: "3.5" }],
        [" 7 ", { inteiro: true, valor: 7n }],
        ["-2", { inteiro: true, valor: -2n }],
        ["1,25", { inteiro: false, valor: "1.25" }],
        [".5", { inteiro: false, valor: "0.5" }],
        ["3.", { inteiro: true, valor: 3n }],
        ["-0.0", { inteiro: true, valor: 0n }],
        ["+7", { inteiro: true, valor: 7n }],
        ["0007", { inteiro: true, valor: 7n }],
        ["2,500", { inteiro: false, valor: "2.5" }],
        ["-1.2300", { inteiro: false, valor: "-1.23" }],
        ["9007199254740993", { inteiro: true, valor: 9007199254740993n }],
        ["100000000000000000000", { inteiro: true, valor: 100000000000000000000n }],
        [
            "9999999999999999999999999999999999999999",
            { inteiro: true, valor: 9999999999999999999999999999999999999999n },
        ],
    ])("converte %s", (entrada, esperado) => {
        expect(converterEntrada(entrada)).toEqual(esperado);
    });

    test.each([
        "abc",
        "NaN",
        "Infinity",
        "-Infinity",
        "3d",
        "0x10",
        "0b11",
        "0o10",
        "1e3",
        "",
        "   ",
        "1.234,56",
        ".",
        ",",
        "+",
        "-",
        "1 2",
    ])("rejeita %p", (entrada) => {
        expect(() => converterEntrada(entrada)).toThrow("Número inválido");
    });
});

describe("classificar", () => {
    test.each([
        ["0", "par"],
        ["2", "par"],
        ["4", "par"],
        ["-2", "par"],
        ["1", "ímpar"],
        ["3", "ímpar"],
        ["-3", "ímpar"],
        ["9007199254740992", "par"],
        ["9007199254740993", "ímpar"],
        ["100000000000000000000", "par"],
        ["100000000000000000001", "ímpar"],
    ])("classifica %s como %s", (entrada, esperado) => {
        expect(classificar(converterEntrada(entrada))).toBe(esperado);
    });

    test.each(["2.5", "-0.5", "3.14", "0,001", "1.0001"])(
        "classifica %s como não inteiro",
        (entrada) => {
            expect(classificar(converterEntrada(entrada))).toBeNull();
        },
    );

    test.each([
        ["3.0", "ímpar"],
        ["8,0", "par"],
        ["-2.00", "par"],
    ])("inteiro escrito com casa decimal %s", (entrada, esperado) => {
        expect(classificar(converterEntrada(entrada))).toBe(esperado);
    });
});

describe("lerNumero", () => {
    let mensagens;

    beforeEach(() => {
        mensagens = capturarConsole();
    });

    test("aceita na primeira tentativa", async () => {
        const { numero, saida } = await executarLerNumero("4\n");

        expect(numero).toEqual({ inteiro: true, valor: 4n });
        expect(saida).toBe(PROMPT);
        expect(mensagens.join("\n")).not.toContain("Entrada inválida");
    });

    test("tenta de novo após erro", async () => {
        const { numero, saida } = await executarLerNumero("abc\n5\n");

        expect(numero).toEqual({ inteiro: true, valor: 5n });
        expect(saida).toBe(PROMPT.repeat(2));
        expect(mensagens).toEqual([
            "Entrada inválida! Você ainda tem 2 tentativa(s).\n",
        ]);
    });

    test("respeita o máximo de tentativas", async () => {
        const { numero, saida } = await executarLerNumero("abc\nabc\n", 2);

        expect(numero).toBeNull();
        expect(saida).toBe(PROMPT.repeat(2));
        expect(mensagens).toEqual([
            "Entrada inválida! Você ainda tem 1 tentativa(s).\n",
            "Entrada inválida!\n",
            "Você excedeu o número de tentativas. Encerrando...",
        ]);
        expect(mensagens.join("\n")).not.toContain("0 tentativa(s)");
    });

    test("ignora entrada em branco sem gastar tentativa", async () => {
        const { numero } = await executarLerNumero("\n   \n4\n", 1);

        expect(numero).toEqual({ inteiro: true, valor: 4n });
        expect(
            mensagens.filter((m) => m.includes("Você não digitou nada")),
        ).toHaveLength(2);
    });

    test("encerra com sair mesmo com espaços e maiúsculas", async () => {
        const { numero, saida } = await executarLerNumero(" SAIR \n");

        expect(numero).toBeNull();
        expect(saida).toBe(PROMPT);
        expect(mensagens).toEqual(["Encerrando o programa. Até logo!"]);
    });

    test("encerra sem erro quando a entrada acaba", async () => {
        const { numero, saida } = await executarLerNumero("");

        expect(numero).toBeNull();
        expect(saida).toBe(PROMPT);
        expect(mensagens).toEqual([
            "\nFim da entrada detectado. Encerrando o programa.",
        ]);
    });

    test("rejeita NaN e continua lendo", async () => {
        const { numero } = await executarLerNumero("NaN\n7\n");

        expect(numero).toEqual({ inteiro: true, valor: 7n });
        expect(mensagens).toEqual([
            "Entrada inválida! Você ainda tem 2 tentativa(s).\n",
        ]);
    });

    test("lê inteiro maior que 2^53 sem perder precisão", async () => {
        const { numero } = await executarLerNumero("9007199254740993\n");

        expect(numero).toEqual({ inteiro: true, valor: 9007199254740993n });
    });
});

describe("main", () => {
    let mensagens;

    beforeEach(() => {
        mensagens = capturarConsole();
    });

    async function rodarMain(entrada) {
        const saida = criarSaida();
        await main(criarEntrada(entrada), saida.stream);
        return saida.texto();
    }

    test("imprime ímpar", async () => {
        const saida = await rodarMain("7\n");

        expect(saida).toBe(PROMPT);
        expect(mensagens).toEqual(["7 é ímpar."]);
    });

    test("imprime par com vírgula decimal", async () => {
        const saida = await rodarMain("8,0\n");

        expect(saida).toBe(PROMPT);
        expect(mensagens).toEqual(["8 é par."]);
    });

    test("avisa quando não é inteiro", async () => {
        const saida = await rodarMain("2,5\n");

        expect(saida).toBe(PROMPT);
        expect(mensagens).toEqual([
            "2.5 não é um número inteiro, então não é par nem ímpar.",
        ]);
    });

    test("imprime inteiro grande corretamente", async () => {
        const saida = await rodarMain("9007199254740993\n");

        expect(saida).toBe(PROMPT);
        expect(mensagens).toEqual(["9007199254740993 é ímpar."]);
    });

    test("encerra com sair", async () => {
        const saida = await rodarMain("sair\n");

        expect(saida).toBe(PROMPT);
        expect(mensagens).toEqual(["Encerrando o programa. Até logo!"]);
    });

    test("encerra quando a entrada acaba", async () => {
        const saida = await rodarMain("");

        expect(saida).toBe(PROMPT);
        expect(mensagens).toEqual([
            "\nFim da entrada detectado. Encerrando o programa.",
        ]);
    });

    test("mostra mensagem de esgotamento", async () => {
        const saida = await rodarMain("a\nb\nc\n");

        expect(saida).toBe(PROMPT.repeat(3));
        expect(mensagens).toEqual([
            "Entrada inválida! Você ainda tem 2 tentativa(s).\n",
            "Entrada inválida! Você ainda tem 1 tentativa(s).\n",
            "Entrada inválida!\n",
            "Você excedeu o número de tentativas. Encerrando...",
        ]);
    });

    test("tenta de novo após erro", async () => {
        const saida = await rodarMain("abc\n7\n");

        expect(saida).toBe(PROMPT.repeat(2));
        expect(mensagens).toEqual([
            "Entrada inválida! Você ainda tem 2 tentativa(s).\n",
            "7 é ímpar.",
        ]);
    });
});
