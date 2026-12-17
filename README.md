# Exercícios de Férias 🏖️

Repositório único com minhas trilhas de estudo. Cada pasta é uma trilha
independente, com seu próprio README, ordem de assuntos e progresso.

## Trilhas

| Trilha | Progresso | Pasta |
| --- | --- | --- |
| Python 🐍 | 1 exercício | [python/](./python) |
| Java ☕ | 1 exercício | [java/](./java) |
| JavaScript 🟨 | 1 exercício | [javascript/](./javascript) |

> Atualize esta tabela (e o README da trilha) sempre que concluir um exercício.

## Estrutura

```
.
├── README.md          # este índice
├── .gitignore         # regras para Python, Java e Node
├── requirements-dev.txt  # dependências de desenvolvimento (pytest)
├── python/            # trilha Python
├── java/              # trilha Java (projeto Maven)
├── javascript/        # trilha JavaScript (Node + Jest)
├── projetos/          # projetos maiores (candidatos a repo próprio)
└── docs/              # anotações, cheatsheets, links e templates
```

## Testes

### Python — pytest

Os exercícios em Python têm testes com [pytest](https://docs.pytest.org/).
Para rodar a partir da raiz do repositório:

```bash
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements-dev.txt
.venv\Scripts\python -m pytest
```

> No Linux/macOS, use `.venv/bin/python` no lugar de `.venv\Scripts\python`.

### Java — JUnit 5 (Maven)

Os exercícios em Java ficam em um projeto Maven com testes em JUnit 5.
Com JDK 17+ e Maven instalados, rode a partir da raiz do repositório:

```bash
mvn -f java/pom.xml test
```

### JavaScript — Jest

Os exercícios em JavaScript têm testes com [Jest](https://jestjs.io/).
Com Node.js e npm instalados, a partir da raiz do repositório:

```bash
cd javascript
npm install
npm test
```

## Convenções

### Nomes

- Pastas e arquivos em minúsculas, sem acentos ou espaços.
- Cada exercício é numerado com zero à esquerda: `ex001`, `ex002`...
- Em Python, exercício de um arquivo só fica direto na pasta da trilha, em
  snake_case: `python/ex001_par_impar.py`.
- Em Java, o projeto segue o layout Maven: código em `java/src/main/java/` e
  testes em `java/src/test/java/`.
- Em JavaScript, os arquivos ficam direto em `javascript/` com os testes ao
  lado: `javascript/ex001.js` e `javascript/ex001.test.js`.
- Exercício com vários arquivos ganha pasta própria em kebab-case:
  `python/ex002-calculadora/`.
- Tópicos numerados na ordem de estudo:
  `01-fundamentos/`, `02-estruturas-de-dados/`.

### Commits

Mensagens curtas no formato `trilha: descrição`:

```
python: ex001 - soma de dois números
java: ex003 - calculadora com switch
docs: cheatsheet de streams
```

Um commit por exercício concluído (ou por bloco pequeno de estudo) mantém o
histórico legível e vira um diário da sua evolução.

### Exercícios

Use o template em [docs/template-exercicio.md](./docs/template-exercicio.md)
quando quiser registrar enunciado, solução e aprendizados.
