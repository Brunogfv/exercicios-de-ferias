import java.math.BigDecimal;
import java.math.BigInteger;
import java.util.Scanner;

public class ParImpar {
    private static final int MAX_TENTATIVAS = 3;

    static BigDecimal converterEntrada(String entrada) {
        return new BigDecimal(entrada.trim().replace(",", "."));
    }

    static String classificar(BigDecimal numero) {
        if (numero.stripTrailingZeros().scale() > 0) {
            return null;
        }
        BigInteger inteiro = numero.toBigIntegerExact();
        return inteiro.mod(BigInteger.TWO).equals(BigInteger.ZERO) ? "par" : "ímpar";
    }

    static BigDecimal lerNumero(Scanner sc, int maxTentativas) {
        int tentativas = 0;

        while (tentativas < maxTentativas) {
            System.out.print("Digite um número (ou 'sair' para encerrar): ");

            if (!sc.hasNextLine()) {
                System.out.println("\nFim da entrada detectado. Encerrando o programa.");
                return null;
            }

            String entrada = sc.nextLine();

            if (entrada.isBlank()) {
                System.out.println("Você não digitou nada. Tente novamente.\n");
                continue;
            }

            if (entrada.trim().equalsIgnoreCase("sair")) {
                System.out.println("Encerrando o programa. Até logo!");
                return null;
            }

            try {
                return converterEntrada(entrada);
            } catch (NumberFormatException e) {
                tentativas++;
                int restante = maxTentativas - tentativas;
                if (restante > 0) {
                    System.out.println("Entrada inválida! Você ainda tem " + restante + " tentativa(s).\n");
                } else {
                    System.out.println("Entrada inválida!\n");
                }
            }
        }

        System.out.println("Você excedeu o número de tentativas. Encerrando...");
        return null;
    }

    public static void main(String[] args) {
        try (Scanner sc = new Scanner(System.in)) {
            BigDecimal numero = lerNumero(sc, MAX_TENTATIVAS);
            if (numero == null) {
                return;
            }

            String resultado = classificar(numero);
            if (resultado == null) {
                System.out.println(numero + " não é um número inteiro, então não é par nem ímpar.");
            } else {
                System.out.println(numero.toBigIntegerExact() + " é " + resultado + ".");
            }
        }
    }
}
