import sys

tentativas = 0
max_tentativas = 3

while tentativas < max_tentativas:
    entrada = input("Digite um número (ou 'sair' para encerrar): ").strip()

    if entrada.lower() == "sair":
        print("Encerrando o programa. Até logo!")
        sys.exit(0)

    entrada = entrada.replace(",", ".")

    try:
        numero = float(entrada)
        break
    except ValueError:
        tentativas += 1
        restante = max_tentativas - tentativas
        print(f"Entrada inválida! Você ainda tem {restante} tentativa(s).\n")
else:
    print("Você excedeu o número de tentativas. Encerrando...")
    sys.exit(1)

if not numero.is_integer():
    print(f"{numero} não é um número inteiro, então não é par nem ímpar.")
else:
    inteiro = int(numero)
    print(f"{inteiro} é {'par' if inteiro % 2 == 0 else 'ímpar'}.")
