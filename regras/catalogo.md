# Catálogo de regras do revisor — v0

Extraído das correções do Prof. Gilleanes Guedes (APS 2025, entregas 1, 3, 4, 6, 7 e 8),
cruzado com o livro *UML 2 – Uma Abordagem Prática* (`livro/uml2.md`) e as aulas do canal
(`transcricoes/`, links com o minuto exato).

## Como ler

Cada regra tem um **tipo de checagem**, que diz como o sistema consegue verificá-la:

| Tipo | Significado | Quem decide |
|---|---|---|
| **E** — estrutural | Olha só a forma de um diagrama (ex.: `executionEnvironment` fora de um nó) | Código, sem IA |
| **C** — consistência | Compara dois artefatos (ex.: objeto do diagrama de atividades × classes) | Código, sem IA |
| **H** — heurística | Padrão de nome/texto que *costuma* indicar o erro (ex.: ação "Exibir rotas" sem laço) | Código emite **aviso**, aluno confirma |
| **S** — semântica | Exige entender o domínio (ex.: "isso é um passo interno, não um caso de uso") | IA sugere, nunca dá veredito |
| **R** — enunciado | Cobertura do que o enunciado pede | Código, comparando com a lista de itens do enunciado |

**Peso** = desconto aplicado pelo professor naquela ocorrência. "×4" = apareceu em 4 lugares.

---

## 1. Escopo e requisitos

| ID | Regra | Tipo | Peso observado | Origem |
|---|---|---|---|---|
| ESC-01 | Todo item do escopo do enunciado precisa ser coberto por pelo menos um caso de uso | R | −0,3 ×3, −0,4 → **−1,3** | fb1 (itens 7, 8, 10, 11) |
| ESC-02 | Não declarar como "fora do escopo" algo que o enunciado pede (ex.: Totens) | R | −0,1 | fb1 |

## 2. Diagrama de casos de uso

| ID | Regra | Tipo | Peso | Origem | Fonte |
|---|---|---|---|---|---|
| UC-01 | `<<include>>` só quando o comportamento é **comum a mais de um** caso de uso. Se só um caso o inclui, é um passo interno e vai para a documentação | E (caso incluído por apenas 1) + S | −0,2 ×3, −0,4 → **−1,0** | fb1 (3, 4, 6, 7) | [Aula UC II @04:40](https://youtu.be/r-k0Q7RHN4E?t=280) |
| UC-02 | Quem fornece dados ao processo é **ator secundário** e deve aparecer associado ao caso de uso (ex.: a pessoa que se credencia) | S + C (ator na documentação × diagrama) | −0,2 / −0,1 | fb1 (2; doc 1) | [Aula UC I @12:59](https://youtu.be/qVemjrDKw2k?t=779), [UC II @03:08](https://youtu.be/r-k0Q7RHN4E?t=188) |
| UC-03 | Quando a informação só vai do sistema ao ator (notificar, acionar), a associação leva **seta de navegabilidade** apontando para o ator | H (verbos notificar/acionar/alertar sem seta) | −0,2 | fb1 (5) | [Aula UC II @03:56](https://youtu.be/r-k0Q7RHN4E?t=236) |
| UC-04 | Se um caso de uso pressupõe dados já cadastrados, precisa existir o caso de uso de **cadastro** correspondente | S | −0,1 | fb1 (doc 1) | |

## 3. Documentação de casos de uso

| ID | Regra | Tipo | Peso | Origem | Fonte |
|---|---|---|---|---|---|
| DOC-01 | O **cenário principal** parte do princípio de que tudo dá certo. Negar, recusar ou notificar a segurança vai para um cenário alternativo | H (negar/recusar/falha/"caso"/"se" no principal) | −0,2 | fb1 (doc 2) | [Aula UC II @13:14](https://youtu.be/r-k0Q7RHN4E?t=794) |
| DOC-02 | Toda **regra de negócio** e validação gera pelo menos um cenário alternativo | C (regra/validação × alternativos) | −0,2 ×2 | fb1 (doc 1, 3) | [Aula UC II @12:32](https://youtu.be/r-k0Q7RHN4E?t=752) |
| DOC-03 | Variações de fluxo (atualizar rota, escolher rota alternativa) são cenários alternativos, não passos do principal | H | −0,1 ×2 | fb1 (doc 5, 6) | |
| DOC-04 | Toda ação do ator é seguida de uma **ação do sistema** | E (alternância ator/sistema) | −0,1 | fb1 (doc 4) | |
| DOC-05 | Atores secundários do diagrama aparecem na documentação, e o contrário também | C | −0,1 | fb1 (doc 1) | |
| DOC-06 | Classificações relevantes do domínio (ex.: **tipo** de pessoa credenciada) devem aparecer | S | −0,1 | fb1 (doc 1) | |

## 4. Diagrama de atividades

| ID | Regra | Tipo | Peso | Origem | Fonte |
|---|---|---|---|---|---|
| ATV-01 | **Todo cenário alternativo** da documentação do caso de uso deve estar no diagrama de atividades | C (alternativos × caminhos/decisões) | −0,2 a −0,4 em **todos os 10** casos → **−3,1** | fb3 | |
| ATV-02 | Objeto em fluxo de objetos deve ser **instância de uma classe que existe** no diagrama de classes, com o **mesmo nome** | C | −0,1 ×4 | fb3 (DadosBiometricos, RotaValida, RegistroPaciente, Incidente×RelatoIncidente) | [Aula Atividades II @05:05](https://youtu.be/H1Cv9Z_YNIw?t=305) |
| ATV-03 | Exibir/percorrer uma **coleção** (rotas, autoridades, itens) exige **laço** | H (ação no plural ou "lista/opções" sem nó de laço/expansão) | −0,2 ×3 | fb3 (2, 9, 10) | [Aula Atividades V @10:56](https://youtu.be/WHpWzLqltXU?t=656) |
| ATV-04 | Dados exibidos precisam ter **origem**: um fluxo de objetos vindo de uma consulta a objetos de alguma classe | E (ação "exibe/valida disponibilidade" sem objeto de entrada) | −0,1 ×3 | fb3 (8, 9) | |
| ATV-05 | Ação que **registra** algo produz um fluxo de objetos de saída | E (registra/cria/grava sem objeto de saída) | −0,1 | fb3 (2) | |
| ATV-06 | **Direção** do fluxo de objetos: uma ação de verificação *recebe* o objeto | H | −0,1 | fb3 (3) | |
| ATV-07 | Cada ação fica na partição de quem a executa (ex.: o ator não preenche o formulário) | S | −0,1 | fb3 (6) | |

## 5. Diagrama de classes → tabelas relacionais

| ID | Regra | Tipo | Peso | Origem | Fonte |
|---|---|---|---|---|---|
| TAB-01 | Atributo cujo tipo é uma **enumeração** deve ser mapeado para uma tabela própria, referenciada por chave estrangeira | C (atributo `<<enumeration>>` × FK no mapeamento) | −0,2 **×21 → −4,2** | fb7 | Livro §4.6.1 e §4.15 |
| TAB-02 | Atributos de domínio fechado em texto (`status*`, `tipo*`, `categoria*`, `genero`, `modalidade`) **poderiam** virar tabela | H (dica) | −0,1 ×9 | fb7 | |
| TAB-03 | Toda **associação** do diagrama de classes aparece no mapeamento, entre as classes certas | C | −0,2 | fb7 (AtendimentoMedico×Pessoa) | Livro §4.15.2 |
| TAB-04 | Uma chave estrangeira referencia uma coluna que **existe**, com o nome dela | C | −0,1 ×2 | fb7 (codigoPessoaParticipante; codigoPessoa em Funcionário) | |
| TAB-05 | Só identificadores são chave estrangeira (`dataHoraAcesso` não é) | E/H | −0,2 | fb7 | |
| TAB-06 | Em associação **1 para 1**, normalmente uma tabela engloba a outra | E (aviso) | −0,1 | fb7 (AutoridadePublica) | Livro §4.15.2, p. 229: "muitas vezes denota um erro de modelagem" |
| TAB-07 | Multiplicidade coerente com o domínio (uma competição tem vários resultados: 1º, 2º, 3º) | S | (comentário) | fb7 | |

## 6. Arquitetura / diagrama de pacotes (microsserviços)

| ID | Regra | Tipo | Peso | Origem | Fonte |
|---|---|---|---|---|---|
| ARQ-01 | **Um serviço por microsserviço**: pacote com dois ou mais serviços deve ser dividido | E (nº de serviços/controladores por pacote > 1) | **−2,0** | fb4 (5) | |
| ARQ-02 | Cada microsserviço tem **camada de apresentação** | E | −1,0 | fb4 (3) | [Aula Microsserviços @02:25](https://youtu.be/ANko-uu2Z54?t=145) |
| ARQ-03 | Cada microsserviço tem **banco de dados próprio**, externo a ele (camada de persistência não basta) | E | −1,0 | fb4 (4) | [Aula Microsserviços @02:28](https://youtu.be/ANko-uu2Z54?t=148) |
| ARQ-04 | Microsserviços devem ser **pequenos** | H (nº de classes acima do limiar) | −1,0 | fb4 (2) | [Aula Microsserviços @00:50](https://youtu.be/ANko-uu2Z54?t=50) |
| ARQ-05 | A justificativa da arquitetura **cita autores** | E (há referência?) + S | −1,0 | fb4 (1) | |

## 7. Diagrama de componentes

| ID | Regra | Tipo | Peso | Origem |
|---|---|---|---|---|
| CMP-01 | API Gateway fica em **pacote próprio** (diagrama executável) | E | −0,3 | fb6 |
| CMP-02 | Páginas do cliente ficam em **outro pacote** | E | −0,3 | fb6 |
| CMP-03 | Existe algum componente de **segurança/proteção** (autenticação, autorização) | E | −0,5 | fb6 |
| CMP-04 | Componente de **banco de dados** em todos os modelos | E | −0,5 | fb6 |
| CMP-05 | Todo microsserviço tem pelo menos uma **classe de entidade** | E/C | −0,3 | fb6 |
| CMP-06 | **APIs e páginas** do cliente aparecem no diagrama de código-fonte | E | −1,0 | fb6 |
| CMP-07 | Componentes de **configuração** e **ajuda** | E | −0,5 | fb6 |

## 8. Diagrama de implantação

| ID | Regra | Tipo | Peso | Origem | Fonte |
|---|---|---|---|---|---|
| IMP-01 | Um `executionEnvironment` precisa estar **dentro de um nó físico** (`device`) | E | **−1,5** | fb8 | [Aula Implantação @09:51](https://youtu.be/q3VCB2a6biY?t=591) |
| IMP-02 | **Todo** microsserviço/componente do diagrama de componentes aparece implantado | C | −0,5 ×2 | fb8 (ServicoSuprimentos, MonitoramentoDeteccao) | |
| IMP-03 | Nomes **idênticos** aos do diagrama de componentes | C | −0,1 | fb8 (ServicoCredencial × ServicoCredenciamento) | |

---

## O que os feedbacks mostram

1. **A maior parte dos pontos perdidos vem de consistência entre artefatos, não de notação.**
   Os três maiores descontos foram: enum não mapeado (−4,2), cenários alternativos ausentes nas
   atividades (−3,1) e estrutura de microsserviços (−6,0 em uma única entrega). Os dois primeiros
   são do tipo **C**: o revisor compara dois diagramas e acha a diferença exata, sem IA. O
   relatório de IA do próprio grupo (`feedback-2025/Quinta/RelatórioIA.pdf`) diz que esse foi o
   ponto fraco do Gemini: "erros recorrentes no mapeamento de dependências".
2. **Nomes divergentes são um erro barato e frequente** (ATV-02, TAB-04, IMP-03). Uma regra de
   "nome igual em todos os diagramas" pega todos eles.
3. **O mesmo erro se repete em todos os casos de uso de uma entrega** (ATV-01 em 10 de 10). Um
   aviso na primeira ocorrência teria evitado os outros nove.

## Formato de entrada: PlantUML

- O grupo de 2025 já usou PlantUML (ver `feedback-2025/Quinta/RelatórioIA.pdf`).
- O livro em `livro/uml2.md` tem **363 figuras reconstruídas em PlantUML**. Elas servem como
  diagramas "gabarito": o revisor não pode acusar nenhum erro nelas. Isso dá um teste automático
  contra falsos positivos usando o próprio material do professor.
- Uma ressalva: as figuras são reconstruções feitas a partir das imagens, não originais do autor.
- Em 2024 o grupo usou Astah (o `.rar` tem a exportação típica do Astah). Para quem usa Astah
  seria preciso um importador de XMI, que pode ficar para uma segunda etapa.

## Lacunas

- `feedback-2025/Segunda/feedback2.txt`, `feedback-2025/Quinta/feedback5.txt` e os dois `.txt` de
  2024 estão **vazios (0 bytes)**. Por isso ainda não há regras vindas de correção para o
  **diagrama de classes conceitual** e o **diagrama de sequência**.
- A documentação de casos de uso precisa de um formato estruturado (passos numerados,
  ator/sistema, cenários com identificador) para que DOC-02, DOC-04 e ATV-01 sejam checados por
  código.
