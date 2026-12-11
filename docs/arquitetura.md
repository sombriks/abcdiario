# Arquitetura da interface

Este documento registra as decisões iniciais para organizar a interface do ABC
Diário. A estrutura separa composições maiores, unidades interativas que
gerenciam um estado individual e partes puramente apresentacionais.

## Composição da aplicação

O fundo permanece praticamente o mesmo durante o uso. O que muda é a composição
apresentada sobre ele, com animações entre uma composição e outra. Por isso, as
áreas principais da interface são tratadas como componentes, e não como páginas
independentes.

As composições principais previstas são:

- abertura;
- seleção de fase;
- jogo;
- configurações;
- dicionário.

Um componente pode ser formado por um ou mais controles e elementos. A
organização visual deve permitir animar a transição entre as composições sem
pressupor uma navegação entre páginas.

## Categorias de interface

### Componentes

Componentes representam as composições maiores da aplicação. Eles podem reunir
controles e elementos para formar uma das áreas principais do jogo. A seleção de
fase e a composição do jogo são exemplos.

### Controles

Controles são unidades menores e interativas. Cada controle normalmente gerencia
um único estado ou valor individual e o reflete visualmente; não é responsável
por compor a interface como um todo.

Exemplos incluem:

- um card com sombra e numeração;
- um botão que contém uma letra;
- um botão de navegação no topo.

Um componente pode reunir diversos controles.

### Elementos

Elementos são partes apresentacionais e não têm responsabilidade sobre estado:
mostram aquilo que lhes cabe, mas não alteram o valor apresentado. Um elemento
pode receber ou exibir um valor sem se tornar responsável por modificá-lo.

Exemplos incluem:

- um ícone de raio;
- um card vazio.

## Critério para distinguir controles e elementos

A distinção não depende do tamanho ou da complexidade visual. O critério é a
responsabilidade sobre o estado: se a unidade gerencia e reflete um valor
individual, é um controle; se apenas apresenta algo e não altera o valor, é um
elemento.

## Levantamento inicial de componentes e elementos

Este levantamento parte do que é possível observar nos [mockups](mockups/). É
uma proposta inicial, não uma lista fechada: as imagens mostram a apresentação,
mas nem sempre revelam quem será responsável por cada estado. A classificação
entre controle e elemento deverá acompanhar o comportamento definido durante a
implementação.

### Componentes de composição

- **Abertura** ([00 — tela inicial](mockups/00-tela-inicial.jpg)): marca do
  jogo, ações no topo e botão para iniciar.
- **Seleção de fase** ([01 — seleção de fase](mockups/01-selecao-de-fase.svg)):
  saldo de estrelas e grade de fases, com indicação de fase disponível,
  selecionada ou bloqueada.
- **Jogo** ([02 — tela de jogo](mockups/02-tela-de-jogo.svg)): palavra em
  formação, grade de letras, objetivos e temporizadores.
- **Configurações** ([06 — configuração](mockups/06-configuração.jpg)):
  opções visuais apresentadas em uma grade de temas, com indicação do tema
  selecionado.
- **Dicionário** ([03 — dicionário A–Z](mockups/03-dicionário-a.jpg),
  [04 — dicionário por letras](mockups/04-dicionário-b.jpg)): filtros e lista
  de palavras; as imagens sugerem mais de uma forma de explorar o conteúdo.

### Componentes sobrepostos

Os mockups apresentam estes componentes sobre o conteúdo atual, sem substituir a
composição de fundo:

- **Detalhe da palavra** ([05 — dicionário C](mockups/05-dicionário-c.jpg)):
  palavra, classe gramatical, separação silábica, definição e exemplo.
- **Objetivos da fase** ([07 — objetivos](mockups/07-objetivos.svg)): requisitos
  da fase e ação para começar ou continuar.
- **Resultado da fase** ([08 — sucesso](mockups/08-sucesso.svg),
  [09 — derrota](mockups/09-derrota.svg)): resumo dos requisitos alcançados;
  podem ser variações de um mesmo componente, com ações diferentes para avançar
  ou tentar novamente.
- **Compra de fase** ([10 — compra de fase](mockups/10-compra-de-fase.svg)):
  custo para desbloquear uma fase, apresentado sobre a seleção.

### Componente compartilhado

- **Barra superior**: componente compartilhado entre as composições, com ações
  de voltar, som, dicionário e configurações.

### Controles candidatos

- Botões de ação no topo, como voltar, som, dicionário e configurações; o
  controle de som pode refletir ligado ou desligado.
- Botões de ação principal, como iniciar, continuar, confirmar, tentar novamente
  e desbloquear.
- Card de fase, que apresenta seu número e estado e permite selecionar uma fase
  disponível ou solicitar seu desbloqueio.
- Botão de letra da grade do jogo, que participa da seleção de letras.
- Filtros do dicionário, incluindo letras e categorias, caso sejam selecionáveis
  como sugerem os mockups.
- Item de palavra na lista do dicionário, caso a interação abra seu detalhe.
- Card de tema nas configurações, caso a interação selecione o tema ativo.

### Elementos candidatos

Se apenas apresentarem informação recebida, sem alterar o valor, estes itens
podem ser elementos:

- ícones e ilustrações de estrela, raio, cubo, flor, bússola, diamante, livro,
  relógio, cadeado, alvo, coroa e coração;
- marca do jogo, textos, rótulos e números exibidos nos cards, objetivos,
  resultados e itens do dicionário;
- indicadores de progresso e barras dos temporizadores;
- molduras, fundos dos cards, painéis e elementos decorativos do cenário.

Um mesmo visual pode combinar as duas categorias: por exemplo, um card de fase
pode ser um controle se selecionável, enquanto o número, o ícone de objetivo e a
moldura dentro dele são elementos. Da mesma forma, uma barra de progresso é
elemento se somente representar o tempo ou o avanço calculado em outra parte.