# APS-Learn

Um sistema de leitura sobre os diagramas da UML, para a disciplina de Análise
e Projeto de Software.

Não é uma ferramenta de desenho nem de revisão: é material de estudo. Cada
diagrama tem uma leitura que explica para que ele serve, mostra os símbolos
que aparecem nele e traz o exemplo correspondente do livro.

O conteúdo vem de **UML 2, Uma Abordagem Prática**, de Gilleanes T. A. Guedes,
Novatec, e do material das aulas.

## Rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | sobe o servidor de desenvolvimento |
| `npm run build` | verifica os tipos e gera `dist/` |
| `npm run preview` | serve o `dist/` já construído |
| `npm test` | roda os testes uma vez |
| `npm run test:watch` | roda os testes a cada alteração |
| `npm run lint` | roda o oxlint |

## As telas

- **Leituras** (`/`) as catorze em duas colunas, estruturais e
  comportamentais, como o livro separa.
- **Leitura** (`/leitura/:slug`) resumo, os três blocos, a faixa de notação
  com os símbolos que o exemplo usa, o exemplo do livro e três avisos.
- **Progresso** (`/progresso`) a lista do que já foi lido.
- **Glossário** (`/glossario`) 166 termos com filtro por assunto e busca.
  Aceita `?q=` no endereço, que é por onde a busca da navbar leva.

A barra de busca da navbar cobre as três coisas ao mesmo tempo: a leitura de
um diagrama, um símbolo da notação e um termo do glossário. A tecla `/` leva o
foco até ela de qualquer tela, e as setas com Enter percorrem o resultado sem
tirar a mão do teclado.

## Como o projeto está organizado

```
src/
  data/leituras.ts     o conteúdo das catorze leituras
  data/glossario.ts    os termos, cada um com a sua área
  diagramas/           as figuras 1.1 a 1.14 do livro, em SVG
  diagramas/base.tsx   as peças comuns: ator, caixa, seta, soquete
  pages/               uma por tela
  components/          navbar, rodapé e o layout que as envolve
  styles/tokens.css    as cores e a tipografia
  testes/              os testes
```

Três decisões que explicam o resto:

**As catorze leituras são a mesma página com dados diferentes.** O texto fica
todo em `data/leituras.ts`. Para mudar o que uma leitura diz, mexe-se ali, não
em catorze arquivos.

**Os exemplos do livro são SVG escrito à mão, não imagem.** Assim não perdem
nitidez no zoom e um traço errado pode ser corrigido sem regerar nada. As
pontas de seta ficam em marcadores do próprio SVG, que acompanham a direção da
linha sozinhos: calcular ângulo na mão foi o que produziu as setas tortas na
primeira versão.

**Não há login.** O que foi lido fica em `localStorage` e não sai do navegador
de quem está lendo. Por isso a tela de progresso é uma lista para marcar, e
não um painel com porcentagem: sem conta de usuário, qualquer número ali seria
inventado.

## Os testes

São 137, e cobrem o que é escrito à mão:

- cada uma das catorze figuras é desenhada e verificada contra coordenada
  inválida, seta apontando para marcador inexistente, rótulo vazio e elemento
  fora do quadro;
- nenhuma leitura pode ficar com campo de texto vazio;
- cada leitura precisa citar a figura do seu próprio número;
- nenhuma leitura repete símbolo ou ilustração dentro de si;
- a navegação encadeia as catorze sem furo;
- todo termo do glossário tem área declarada e definição;
- a busca acha toda leitura pelo nome do diagrama e todo termo pelo próprio
  nome, e nenhum resultado aponta para uma rota que não existe.

## Publicar

A construção gera só arquivos estáticos, então serve qualquer hospedagem de
site estático.

Se o endereço final não for a raiz do domínio, o caminho precisa ser informado
na construção, senão as ilustrações em `/arte` não são encontradas:

```bash
BASE_URL=/APS-learn/ npm run build
```

No Git Bash do Windows é preciso desligar a conversão de caminho, senão o
`/APS-learn/` vira `C:/Program Files/Git/APS-learn/`:

```bash
MSYS_NO_PATHCONV=1 BASE_URL=/APS-learn/ npm run build
```

Como é um sistema de página única, o servidor precisa devolver o `index.html`
para qualquer rota; sem isso, abrir `/glossario` direto dá 404.

## Assets

As 128 ilustrações em `public/arte` são recortes das folhas desenhadas para o
projeto, que ficam em `referencia/` na raiz do repositório. Essa pasta tem
186 MB e **não é versionada**: é material de origem, não entra na construção.
