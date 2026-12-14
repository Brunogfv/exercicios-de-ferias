import sys

MAX_TENTATIVAS = 3


def converter_entrada(entrada):
    """Converte o texto digitado em float, aceitando vírgula como decimal."""
    return float(entrada.strip().replace(",", "."))


def classificar(numero):
    """Retorna 'par', 'ímpar' ou None se o número não for inteiro."""
    if not numero.is_integer():
        return None
    return "par" if int(numero) % 2 == 0 else "ímpar"


def ler_numero(max_tentativas=MAX_TENTATIVAS):
    """Lê um número válido do usuário.

    Retorna None se o usuário digitar 'sair' ou esgotar as tentativas.
    """
    for tentativa in range(1, max_tentativas + 1):
        entrada = input("Digite um número (ou 'sair' para encerrar): ")

        if entrada.strip().lower() == "sair":
            print("Encerrando o programa. Até logo!")
            return None

        try:
            return converter_entrada(entrada)
        except ValueError:
            restante = max_tentativas - tentativa
            if restante:
                print(f"Entrada inválida! Você ainda tem {restante} tentativa(s).\n")
            else:
                print("Entrada inválida!\n")

    print("Você excedeu o número de tentativas. Encerrando...")
    return None


def main():
    numero = ler_numero()
    if numero is None:
        return

    resultado = classificar(numero)
    if resultado is None:
        print(f"{numero} não é um número inteiro, então não é par nem ímpar.")
    else:
        print(f"{int(numero)} é {resultado}.")


if __name__ == "__main__":
    sys.exit(main())
