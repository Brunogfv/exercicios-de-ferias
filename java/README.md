# Trilha Java ☕

## Objetivo

Registrar minha evolução em Java: sintaxe, orientação a objetos, coleções e
ecossistema (Maven, testes).

## Progresso

Status: ⬜ não iniciado · 🟡 em andamento · ✅ concluído

| # | Tópico | Status |
| --- | --- | --- |
| 01 | Fundamentos (sintaxe, tipos, operadores) | ⬜ |
| 02 | Condicionais e laços | ⬜ |
| 03 | Arrays e métodos | ⬜ |
| 04 | Orientação a objetos (classes, herança, interfaces) | ⬜ |
| 05 | Coleções (List, Map, Set) | ⬜ |
| 06 | Exceções | ⬜ |
| 07 | Generics | ⬜ |
| 08 | Streams e lambdas | ⬜ |
| 09 | Maven e estrutura de projeto | 🟡 |
| 10 | Testes com JUnit | 🟡 |

> Ajuste a lista conforme o curso/trilha que estiver seguindo.

## Exercícios

| Exercício | Tópico | Status |
| --- | --- | --- |
| [ex001 - par ou ímpar](./src/main/java/ParImpar.java) ([testes](./src/test/java/ParImparTest.java)) | Fundamentos | ✅ |

## Estrutura

```
java/
├── pom.xml
└── src/
    ├── main/java/ParImpar.java
    └── test/java/ParImparTest.java
```

## Como compilar e rodar

Com JDK 17+ instalado, a partir da pasta `java/`:

```bash
javac -encoding UTF-8 -d target/classes src/main/java/ParImpar.java
java -cp target/classes ParImpar
```

## Testes

Os testes usam JUnit 5 e Maven. A partir da raiz do repositório:

```bash
mvn -f java/pom.xml test
```

Ou, de dentro da pasta `java/`:

```bash
mvn test
```

## Anotações

- 
