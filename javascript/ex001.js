const readLine = require("node:readline");

const MAX_TENTATIVAS = 3;

function converterEntrada (entrada) {
    const normalizada = entrada.trim().replace(",", ".");
    const partes = /^([+-]?)(?:(\d+)(?:\.(\d*))?|\.(\d+))$/.exec(normalizada);

    if (!partes) {
        throw new Error("Número inválido");
    }

    const sinal = partes[1];
    const parteInteira = (partes[2] ?? "0").replace(/^0+(?=\d)/, "");
    const parteFracionaria = partes[3] ?? partes[4] ?? "";

    if (/^0*$/.test(parteFracionaria)) {
        const digitos = sinal === "-" && parteInteira !== "0" ? `-${parteInteira}` : parteInteira;
        return { inteiro: true, valor: BigInt(digitos) };
    }

    const fracao = parteFracionaria.replace(/0+$/, "");
    return {
        inteiro: false,
        valor: `${sinal === "-" ? "-" : ""}${parteInteira}.${fracao}`,
    };
}

function classificar (numero) {
    if (!numero.inteiro) {
        return null;
    }
    return numero.valor % 2n === 0n ? "par" : "ímpar";
}

// Lê a próxima linha sem perder entradas que chegam antes da pergunta
// (ex.: entrada pipada) e devolve null quando a entrada acaba.
function criarPerguntar (rl) {
    const linhas = [];
    const pendentes = [];
    let fechado = Boolean(rl.closed);

    rl.on("line", (linha) => {
        if (pendentes.length > 0) {
            pendentes.shift()(linha);
        } else {
            linhas.push(linha);
        }
    });

    rl.on("close", () => {
        fechado = true;
        while (pendentes.length > 0) {
            pendentes.shift()(null);
        }
    });

    return function perguntar (pergunta) {
        return new Promise((resolve) => {
            if (linhas.length > 0) {
                if (fechado) {
                    if (rl.output) {
                        rl.output.write(pergunta);
                    }
                } else {
                    rl.setPrompt(pergunta);
                    rl.prompt();
                }
                resolve(linhas.shift());
                return;
            }

            if (fechado) {
                resolve(null);
                return;
            }

            rl.setPrompt(pergunta);
            rl.prompt();
            pendentes.push(resolve);
        });
    };
}

async function lerNumero (rl, maxTentativas) {
    const perguntar = criarPerguntar(rl);
    let tentativas = 0;

    while (tentativas < maxTentativas) {
        const entrada = await perguntar("Digite um número (ou 'sair' para encerrar): ");

        if (entrada === null) {
            console.log("\nFim da entrada detectado. Encerrando o programa.");
            return null;
        }

        if (entrada.trim() === "") {
            console.log("Você não digitou nada. Tente novamente.\n");
            continue;
        }

        if (entrada.trim().toLowerCase() === "sair") {
            console.log("Encerrando o programa. Até logo!");
            return null;
        }

        try {
            return converterEntrada(entrada);
        } catch {
            tentativas++;
            const restante = maxTentativas - tentativas;
            if (restante > 0) {
                console.log(`Entrada inválida! Você ainda tem ${restante} tentativa(s).\n`);
            } else {
                console.log("Entrada inválida!\n");
            }
        }
    }

    console.log("Você excedeu o número de tentativas. Encerrando...");
    return null;
}

async function main (input = process.stdin, output = process.stdout) {
    const rl = readLine.createInterface({
        input,
        output,
    });

    try {
        const numero = await lerNumero(rl, MAX_TENTATIVAS);
        if (numero === null) {
            return;
        }

        const resultado = classificar(numero);
        if (resultado === null) {
            console.log(`${numero.valor} não é um número inteiro, então não é par nem ímpar.`);
        } else {
            console.log(`${numero.valor} é ${resultado}.`);
        }
    } finally {
        rl.close();
    }
}

if (require.main === module) {
    main();
}

module.exports = { converterEntrada, classificar, criarPerguntar, lerNumero, main };
