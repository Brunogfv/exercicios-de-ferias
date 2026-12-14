import pytest

from ex001_par_impar import classificar, converter_entrada, ler_numero, main


@pytest.mark.parametrize(
    ("numero", "esperado"),
    [
        (0.0, "par"),
        (2.0, "par"),
        (4.0, "par"),
        (-2.0, "par"),
        (1.0, "ímpar"),
        (3.0, "ímpar"),
        (-3.0, "ímpar"),
    ],
)
def test_classificar_inteiros(numero, esperado):
    assert classificar(numero) == esperado


@pytest.mark.parametrize("numero", [2.5, -0.5, 3.14])
def test_classificar_nao_inteiros(numero):
    assert classificar(numero) is None


@pytest.mark.parametrize(
    ("entrada", "esperado"),
    [
        ("3", 3.0),
        ("3.0", 3.0),
        ("3,5", 3.5),
        (" 7 ", 7.0),
        ("-2", -2.0),
        ("1,25", 1.25),
    ],
)
def test_converter_entrada(entrada, esperado):
    assert converter_entrada(entrada) == esperado


def test_converter_entrada_invalida():
    with pytest.raises(ValueError):
        converter_entrada("abc")


def test_ler_numero_aceita_na_primeira_tentativa(monkeypatch):
    monkeypatch.setattr("builtins.input", lambda _: "4")
    assert ler_numero() == 4.0


def test_ler_numero_tenta_de_novo_apos_erro(monkeypatch, capsys):
    respostas = iter(["abc", "5"])
    monkeypatch.setattr("builtins.input", lambda _: next(respostas))

    assert ler_numero() == 5.0
    assert "2 tentativa(s)" in capsys.readouterr().out


def test_ler_numero_respeita_max_tentativas(monkeypatch, capsys):
    monkeypatch.setattr("builtins.input", lambda _: "abc")

    assert ler_numero(max_tentativas=2) is None
    saida = capsys.readouterr().out
    assert "1 tentativa(s)" in saida
    assert "excedeu o número de tentativas" in saida


def test_ler_numero_com_sair(monkeypatch, capsys):
    monkeypatch.setattr("builtins.input", lambda _: " SAIR ")

    assert ler_numero() is None
    assert "Encerrando o programa" in capsys.readouterr().out


def test_main_imprime_impar(monkeypatch, capsys):
    monkeypatch.setattr("builtins.input", lambda _: "7")

    main()

    assert capsys.readouterr().out == "7 é ímpar.\n"


def test_main_imprime_par(monkeypatch, capsys):
    monkeypatch.setattr("builtins.input", lambda _: "8,0")

    main()

    assert capsys.readouterr().out == "8 é par.\n"


def test_main_avisa_quando_nao_e_inteiro(monkeypatch, capsys):
    monkeypatch.setattr("builtins.input", lambda _: "2,5")

    main()

    assert "não é um número inteiro" in capsys.readouterr().out


def test_main_nao_imprime_nada_ao_sair(monkeypatch, capsys):
    monkeypatch.setattr("builtins.input", lambda _: "sair")

    main()

    assert capsys.readouterr().out == "Encerrando o programa. Até logo!\n"
