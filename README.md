# APS-Learn

Um sistema de leitura sobre os diagramas da UML, feito para a disciplina de
Análise e Projeto de Software.

**→ [ede-ch.github.io/APS-learn](https://ede-ch.github.io/APS-learn/)**

Não desenha diagrama e não corrige o diagrama de ninguém: ensina a ler. São
catorze leituras, uma para cada diagrama da linguagem. Cada uma explica para
que o diagrama serve, mostra os símbolos que aparecem nele e traz o exemplo
correspondente do livro, redesenhado.

O conteúdo vem de **UML 2, Uma Abordagem Prática**, de Gilleanes T. A. Guedes,
Novatec, e do material das aulas.

## As telas

| Tela | O que tem |
| --- | --- |
| Leituras | As catorze em duas colunas, estruturais e comportamentais |
| Leitura | Resumo, três blocos, a notação, o exemplo do livro e três avisos |
| Progresso | Lista para marcar o que já foi lido |
| Glossário | 166 termos com filtro por assunto e busca |

A busca da navbar atravessa as três coisas ao mesmo tempo: a leitura de um
diagrama, um símbolo da notação e um termo do glossário. A tecla `/` leva o
foco até ela de qualquer tela.

## Rodar

O sistema fica em [`app/`](app). Precisa de Node 22 ou mais novo.

```bash
cd app
npm install
npm run dev
```

Abre em `http://localhost:5173`. O [README do app](app/README.md) explica a
organização do código, os testes e como publicar.

## O que tem neste repositório

```
app/            o sistema: React, TypeScript e Vite
livro/          o livro do professor extraído para markdown, com as 363
                figuras reconstruídas em PlantUML
video/          o vídeo de retrospectiva e o roteiro da narração
transcricoes/   transcrições das aulas gravadas
regras/         catálogo de regras usado na revisão dos trabalhos
.github/        o fluxo que publica no GitHub Pages
```

As catorze figuras do sistema saíram do `livro/`: cada exemplo foi conferido
contra o PlantUML da figura correspondente antes de ser desenhado, e há
testes que garantem que cada leitura cita a figura do seu próprio número.

## Fora do git

Três conjuntos de arquivos ficam de fora de propósito, e estão no
[`.gitignore`](.gitignore):

**As pastas de feedback** trazem comentários de colegas sobre trabalhos,
alguns com nota. Não foram escritos para ficar públicos.

**`conteúdos/`** são os slides do professor, material de aula dele.

**`referencia/`** são as folhas de ilustração desenhadas para o projeto,
186 MB de PNG. Os recortes que o sistema usa estão em `app/public/arte`.

## Publicação

A cada push na `main`, o fluxo roda o lint, os 137 testes e a construção, e
publica no GitHub Pages. A construção usa `BASE_URL` para o site funcionar
fora da raiz do domínio, e publica o `index.html` também como `404.html` para
que as rotas internas respondam quando abertas direto.
