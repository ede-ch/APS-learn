# Vídeo de retrospectiva — roteiro

Narração em tom de pregão, gravada com voz sintetizada.
**283 palavras, 1 min 36 s** no áudio final, a cerca de 176 palavras por
minuto. O limite da atividade é 2 minutos.

---

## Texto corrido

> Chegou a prova de Análise e Projeto de Software e você ainda confunde
> agregação com composição? Então presta atenção no que eu tenho aqui.
>
> APS-Learn! Catorze diagramas da UML, catorze leituras, tudo num lugar só.
> De graça, sem cadastro, sem login, sem enrolação.
>
> Abriu a tela e já tá tudo separado: estruturais de um lado, comportamentais
> do outro. Escolhe um e olha o que vem.
>
> Em uma frase, o que aquele diagrama mostra. Em três blocos, para que serve,
> quando usar e o que vem depois dele no projeto. Pronto, você já sabe onde
> ele entra.
>
> E tem mais! A faixa da notação não vem com símbolo genérico, não senhor.
> Vem com exatamente os que aparecem no exemplo daquela página. Nem um a
> mais, nem um a menos.
>
> E que exemplo, minha gente! A figura do livro do Gilleanes, redesenhada
> traço por traço. O ator, a fronteira, o controle e a entidade, com as
> mensagens na ordem exata. É o diagrama do livro, do jeito que ele é.
>
> No fim de cada leitura, três avisos: o que reparar, a boa prática, e o erro
> comum. Aquele erro que custa ponto.
>
> Esqueceu um termo no meio da aula? Digita na busca. Uma palavra só, e ela
> devolve a leitura, o símbolo da notação e o verbete do glossário. Tudo
> junto! São cento e sessenta e seis termos esperando por você.
>
> Marcou o que já leu, o sistema guarda e mostra o que ainda falta.
>
> E olha a garantia: as catorze figuras são desenho vetorial, com cento e
> trinta e sete testes vigiando para que nenhum traço saia do lugar.
>
> APS-Learn. Abre no celular, abre no computador, abre agora. O link tá logo
> aqui embaixo.

---

## As onze cenas

Os tempos saíram da detecção de pausas do próprio áudio, não de estimativa.

| Tempo | Narração | Tela |
| --- | --- | --- |
| 0:00 | Chegou a prova… o que eu tenho aqui | O aviso de erro comum da leitura de classes, que fala de agregação e composição |
| 0:08 | APS-Learn! Catorze diagramas… | A home, com o título |
| 0:14 | Abriu a tela e já tá tudo separado… | As duas colunas de diagramas |
| 0:23 | Em uma frase… onde ele entra | A leitura de sequência: resumo e os três blocos |
| 0:35 | E tem mais! A faixa da notação… | A faixa da notação, passando pelos símbolos |
| 0:45 | E que exemplo, minha gente!… | O exemplo da figura 1.5 |
| 0:59 | No fim de cada leitura, três avisos… | Os três cartões de aviso |
| 1:07 | Esqueceu um termo no meio da aula?… | A busca, digitando `estado` |
| 1:19 | Marcou o que já leu… | O progresso, marcando duas leituras |
| 1:24 | E olha a garantia… | O código da figura e os testes passando |
| 1:32 | APS-Learn. Abre no celular… | A home de novo, já com as leituras marcadas |

---

## Como o vídeo foi montado

A locução entra pronta. O alinhamento é feito por programa: as pausas do
áudio são detectadas, e os onze blocos de texto são distribuídos entre elas
escolhendo os cortes que deixam o ritmo de cada bloco mais perto do ritmo
médio da locução.

A tela é gravada com o Playwright, que faz a rolagem e os cliques nos tempos
exatos de cada cena. Todas as onze entraram com menos de meio segundo de
diferença do alvo.

O script da gravação e o do alinhamento ficam fora do repositório, no
diretório de trabalho da sessão: são ferramenta de produção, não parte do
sistema.
