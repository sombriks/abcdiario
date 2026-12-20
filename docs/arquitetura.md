# Arquitetura da interface

Linhas diretoras de como montar esse jogo

Este documento apresenta os princípios que orientam a organização do código e
ajuda a decidir onde implementar cada responsabilidade. As definições a seguir
servem como referência para manter claras as divisões entre interface, lógica
reativa e comportamento da aplicação.

## Orientação à Reatividade

Tudo aqui é construído seguindo [princípios reativos][reatividade].

[reatividade]: https://sombriks.com.br/blog/0103-ten-reacrtive-design-patterns/

Na prática, tecemos redes de estados primitivos e estados derivados, fazemos 
ingestão de eventos e observamos os efeitos colaterais das mudanças de estado.

## Hierarquia

A aplicação é organizada em três níveis:

1. **Componentes** formam as telas e os diálogos da aplicação. Eles coordenam
   o conteúdo exibido e podem compor outros componentes, controles e elementos.
2. **Controles** representam interações com significado para a aplicação, como
   selecionar uma fase, escolher uma letra ou mudar de tema. Eles recebem os
   dados necessários e comunicam as ações ao componente que os utiliza.
3. **Elementos** são peças visuais reutilizáveis, como cards, botões genéricos,
   pílulas e ícones. Eles apresentam conteúdo e oferecem a estrutura visual
   para os controles e componentes.

Em geral, componentes compõem controles e elementos; controles podem usar
elementos para sua apresentação. Essa hierarquia é conceitual: um componente
também pode usar elementos diretamente, e componentes podem ser compostos por
outros componentes.

Como critério prático, controles interpretam o comportamento ou os dados segundo
a semântica da aplicação; elementos apresentam conteúdo e estados recebidos sem
decidir essa semântica.

## Composables

Composables são funções JavaScript reutilizáveis que usam a Composition API do
Vue para encapsular e compartilhar lógica reativa. Podem expor `ref`, `computed`
e funções para que componentes e controles reutilizem estado e comportamento
sem duplicar implementação. Apesar do nome, não são componentes visuais: não
renderizam templates e não ocupam um nível próprio na hierarquia da interface.

Neste projeto, `useFase`, `useDicionario`, `useTema` e `useSom` são exemplos de
composables que disponibilizam estado reativo para diferentes partes da
aplicação. Consulte o guia oficial do Vue sobre
[Composables](https://vuejs.org/guide/reusability/composables.html).

## Componentes

Arquivos em `src/app/components/`:

| Componente | Responsabilidade |
| --- | --- |
| [Abertura](../src/app/components/Abertura.vue) | Apresenta a abertura do jogo e inicia a navegação para a seleção de fases. |
| [BarraSuperior](../src/app/components/BarraSuperior.vue) | Reúne os controles globais de voltar, dicionário, configurações e som. |
| [Configuracoes](../src/app/components/Configuracoes.vue) | Apresenta a seleção de temas disponíveis. |
| [Dicionario](../src/app/components/Dicionario.vue) | Filtra e lista palavras, e abre o detalhe de um verbete selecionado. |
| [DicionarioVerbete](../src/app/components/DicionarioVerbete.vue) | Mostra os dados detalhados da palavra selecionada em um diálogo. |
| [FaseDesbloqueio](../src/app/components/FaseDesbloqueio.vue) | Ponto de composição do diálogo de desbloqueio de fase. |
| [FaseSelecao](../src/app/components/FaseSelecao.vue) | Apresenta as fases e encaminha a seleção de fase disponível ou bloqueada. |
| [Jogo](../src/app/components/Jogo.vue) | Compõe a área principal do jogo, incluindo os diálogos de objetivo e resultado. |
| [JogoObjetivo](../src/app/components/JogoObjetivo.vue) | Apresenta os objetivos da fase e a ação para iniciar ou continuar o jogo. |
| [JogoResultado](../src/app/components/JogoResultado.vue) | Ponto de composição para o resultado da fase. |

## Controles

Arquivos em `src/app/controls/`:

| Controle | Responsabilidade |
| --- | --- |
| [BotaoConfiguracao](../src/app/controls/BotaoConfiguracao.vue) | Abre a composição de configurações. |
| [BotaoDicionario](../src/app/controls/BotaoDicionario.vue) | Abre a composição do dicionário. |
| [BotaoSom](../src/app/controls/BotaoSom.vue) | Aciona e apresenta o estado do som. |
| [BotaoVoltar](../src/app/controls/BotaoVoltar.vue) | Retorna à composição anterior ou à navegação definida pela aplicação. |
| [Fase](../src/app/controls/Fase.vue) | Apresenta um card de fase e comunica quando ele é selecionado. |
| [Palavra](../src/app/controls/Palavra.vue) | Apresenta a palavra em formação no jogo. |
| [Tema](../src/app/controls/Tema.vue) | Apresenta uma prévia de tema e ativa o tema selecionado. |
| [Tempo](../src/app/controls/Tempo.vue) | Apresenta o controle visual de tempo usado na fase e na formação da palavra. |

## Elementos

Arquivos em `src/app/elements/`:

| Elemento | Responsabilidade |
| --- | --- |
| [Botao](../src/app/elements/Botao.vue) | Botão genérico para receber conteúdo e interação do componente que o utiliza. |
| [Card](../src/app/elements/Card.vue) | Contêiner visual de conteúdo em formato de card. |
| [DivElastica](../src/app/elements/DivElastica.vue) | Contêiner com transição visual elástica para seu conteúdo. |
| [FundoDialogo](../src/app/elements/FundoDialogo.vue) | Apresenta o fundo sobreposto de diálogo conforme a propriedade de visibilidade. |
| [Icone](../src/app/elements/Icone.vue) | Mapeia uma categoria para o glifo correspondente. |
| [Letra](../src/app/elements/Letra.vue) | Apresenta uma letra e o estado visual recebido para sua seleção. |
| [Pilula](../src/app/elements/Pilula.vue) | Apresenta um rótulo compacto, opcionalmente acompanhado de ícone e detalhe. |


## Uso de JSDoc

O projeto usa JavaScript, sem adotar TypeScript. Comentários JSDoc são uma
exceção e devem ser usados apenas quando a IDE não consegue inferir a forma dos
dados por conta própria, como quando a informação de tipo se perde na passagem
entre componentes ou em uma chamada de função.

Nesses casos, documentamos a estrutura com `@typedef` perto da origem dos dados
e referenciamos esse tipo no componente ou na função que precisa da inferência.
Anotações devem se limitar ao mínimo necessário para oferecer suporte útil à
IDE: não adicionar JSDoc a valores que o JavaScript já permite inferir. Essas
anotações servem à IDE e não validam os dados nem alteram o comportamento em
execução. Consulte a
[referência de JSDoc suportada pelo TypeScript](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html).
