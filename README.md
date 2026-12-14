# Exercícios de Férias 🏖️

Repositório único com minhas trilhas de estudo. Cada pasta é uma trilha
independente, com seu próprio README, ordem de assuntos e progresso.

## Trilhas

| Trilha | Progresso | Pasta |
| --- | --- | --- |
| Python 🐍 | 1 exercício | [python/](./python) |
| Java ☕ | 0 exercícios | [java/](./java) |
| JavaScript 🟨 | 0 exercícios | [javascript/](./javascript) |

> Atualize esta tabela (e o README da trilha) sempre que concluir um exercício.

## Estrutura

```
.
├── README.md          # este índice
├── .gitignore         # regras para Python, Java e Node
├── python/            # trilha Python
├── java/              # trilha Java
├── javascript/        # trilha JavaScript
├── projetos/          # projetos maiores (candidatos a repo próprio)
└── docs/              # anotações, cheatsheets, links e templates
```

## Convenções

### Nomes

- Pastas e arquivos em minúsculas, sem acentos ou espaços.
- Cada exercício é numerado com zero à esquerda: `ex001`, `ex002`...
- Exercício de um arquivo só fica direto na pasta da trilha, em snake_case:
  `python/ex001_par_impar.py`.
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
