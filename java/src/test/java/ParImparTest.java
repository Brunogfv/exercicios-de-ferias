import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.PrintStream;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

class ParImparTest {

    private static final String PROMPT = "Digite um número (ou 'sair' para encerrar): ";

    private PrintStream saidaOriginal;
    private InputStream entradaOriginal;
    private ByteArrayOutputStream saidaCapturada;

    @BeforeEach
    void prepararAmbiente() {
        saidaOriginal = System.out;
        entradaOriginal = System.in;
        saidaCapturada = new ByteArrayOutputStream();
        System.setOut(new PrintStream(saidaCapturada, true, StandardCharsets.UTF_8));
    }

    @AfterEach
    void restaurarAmbiente() {
        System.setIn(entradaOriginal);
        System.setOut(saidaOriginal);
    }

    private String saida() {
        System.out.flush();
        // No Windows, println usa \r\n; normaliza para \n para o teste ser portátil.
        return saidaCapturada.toString(StandardCharsets.UTF_8).replace("\r\n", "\n");
    }

    private static Scanner scannerCom(String entrada) {
        return new Scanner(
                new ByteArrayInputStream(entrada.getBytes(StandardCharsets.UTF_8)),
                StandardCharsets.UTF_8);
    }

    private static void assertBigDecimalIgual(String esperado, BigDecimal atual) {
        assertEquals(0, atual.compareTo(new BigDecimal(esperado)),
                () -> "esperado " + esperado + " mas foi " + atual);
    }

    private void rodarMain(String entrada) {
        System.setIn(new ByteArrayInputStream(entrada.getBytes(StandardCharsets.UTF_8)));
        ParImpar.main(new String[0]);
    }

    // ---------- converterEntrada ----------

    @ParameterizedTest
    @CsvSource({
            "3, 3",
            "3.0, 3.0",
            "'3,5', 3.5",
            "' 7 ', 7",
            "-2, -2",
            "'1,25', 1.25"
    })
    void converterEntradaAceitaNumeros(String entrada, String esperado) {
        assertBigDecimalIgual(esperado, ParImpar.converterEntrada(entrada));
    }

    @ParameterizedTest
    @ValueSource(strings = {"abc", "NaN", "Infinity", "-Infinity", "3d", "", "   ", "1.234,56"})
    void converterEntradaRejeitaFormatosInvalidos(String entrada) {
        assertThrows(NumberFormatException.class, () -> ParImpar.converterEntrada(entrada));
    }

    // ---------- classificar ----------

    @ParameterizedTest
    @CsvSource({
            "0, par",
            "2, par",
            "4, par",
            "-2, par",
            "1, ímpar",
            "3, ímpar",
            "-3, ímpar",
            "9007199254740993, ímpar",
            "100000000000000000000, par"
    })
    void classificarInteiros(String numero, String esperado) {
        assertEquals(esperado, ParImpar.classificar(new BigDecimal(numero)));
    }

    @ParameterizedTest
    @ValueSource(strings = {"2.5", "-0.5", "3.14", "1e-3"})
    void classificarNaoInteirosRetornaNull(String numero) {
        assertNull(ParImpar.classificar(new BigDecimal(numero)));
    }

    @Test
    void classificarAceitaInteiroEscritoComCasaDecimal() {
        assertEquals("ímpar", ParImpar.classificar(ParImpar.converterEntrada("3,0")));
        assertEquals("par", ParImpar.classificar(ParImpar.converterEntrada("8.0")));
    }

    // ---------- lerNumero ----------

    @Test
    void lerNumeroAceitaNaPrimeiraTentativa() {
        BigDecimal numero = ParImpar.lerNumero(scannerCom("4\n"), 3);

        assertBigDecimalIgual("4", numero);
        assertTrue(saida().contains("Digite um número"));
        assertFalse(saida().contains("Entrada inválida"));
    }

    @Test
    void lerNumeroTentaDeNovoAposErro() {
        BigDecimal numero = ParImpar.lerNumero(scannerCom("abc\n5\n"), 3);

        assertBigDecimalIgual("5", numero);
        assertTrue(saida().contains("Entrada inválida! Você ainda tem 2 tentativa(s)."));
    }

    @Test
    void lerNumeroRespeitaMaxTentativas() {
        BigDecimal numero = ParImpar.lerNumero(scannerCom("abc\nabc\n"), 2);

        assertNull(numero);
        assertTrue(saida().contains("1 tentativa(s)"));
        assertTrue(saida().contains("excedeu o número de tentativas"));
        assertFalse(saida().contains("0 tentativa(s)"));
    }

    @Test
    void lerNumeroIgnoraEntradaEmBrancoSemGastarTentativa() {
        BigDecimal numero = ParImpar.lerNumero(scannerCom("\n   \n4\n"), 1);

        assertBigDecimalIgual("4", numero);
        assertTrue(saida().contains("Você não digitou nada"));
    }

    @Test
    void lerNumeroEncerraComSairMesmoComEspacosEMaiusculas() {
        BigDecimal numero = ParImpar.lerNumero(scannerCom(" SAIR \n"), 3);

        assertNull(numero);
        assertTrue(saida().contains("Encerrando o programa. Até logo!"));
    }

    @Test
    void lerNumeroEncerraSemErroQuandoEntradaAcaba() {
        BigDecimal numero = ParImpar.lerNumero(scannerCom(""), 3);

        assertNull(numero);
        assertTrue(saida().contains("Fim da entrada detectado"));
    }

    @Test
    void lerNumeroRejeitaNaNComoEntradaInvalida() {
        BigDecimal numero = ParImpar.lerNumero(scannerCom("NaN\n7\n"), 3);

        assertBigDecimalIgual("7", numero);
        assertTrue(saida().contains("Entrada inválida!"));
    }

    // ---------- main ----------

    @Test
    void mainImprimeImpar() {
        rodarMain("7\n");

        assertEquals(PROMPT + "7 é ímpar.\n", saida());
    }

    @Test
    void mainImprimeParComVirgulaDecimal() {
        rodarMain("8,0\n");

        assertEquals(PROMPT + "8 é par.\n", saida());
    }

    @Test
    void mainAvisaQuandoNaoEInteiro() {
        rodarMain("2,5\n");

        assertEquals(PROMPT + "2.5 não é um número inteiro, então não é par nem ímpar.\n", saida());
    }

    @Test
    void mainEncerraComSair() {
        rodarMain("sair\n");

        assertEquals(PROMPT + "Encerrando o programa. Até logo!\n", saida());
    }

    @Test
    void mainEncerraQuandoEntradaAcaba() {
        rodarMain("");

        assertEquals(PROMPT + "\nFim da entrada detectado. Encerrando o programa.\n", saida());
    }

    @Test
    void mainMostraMensagemDeEsgotamento() {
        rodarMain("a\nb\nc\n");

        String esperado = PROMPT + "Entrada inválida! Você ainda tem 2 tentativa(s).\n\n"
                + PROMPT + "Entrada inválida! Você ainda tem 1 tentativa(s).\n\n"
                + PROMPT + "Entrada inválida!\n\n"
                + "Você excedeu o número de tentativas. Encerrando...\n";
        assertEquals(esperado, saida());
    }
}
