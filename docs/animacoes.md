# Animações

Este documento explica, passo a passo, as animações atualmente implementadas
no ABC Diário. A ideia é registrar não apenas os valores de CSS, mas também
como o Vue e o navegador trabalham juntos para apresentar cada movimento.

## Dois mecanismos: transição e animação

Uma `transition` suaviza a mudança entre dois estados CSS. Ela é apropriada
quando algo aparece ou desaparece por causa de uma condição, como o botão
Voltar na barra de navegação superior.

Uma `animation` executa uma sequência de quadros definida em `@keyframes`.
Pode começar automaticamente quando o elemento é montado, ter etapas
intermediárias e usar atraso, como acontece com a logo e a ação da abertura.

O Vue coordena a montagem dos componentes e, no caso de `<Transition>`, aplica
e remove classes nos momentos apropriados. O CSS define os estilos e a duração
do movimento. O navegador interpola os valores entre os quadros.

## Troca das composições

Em [`App.vue`](../src/app/App.vue), a composição ativa é renderizada
dinamicamente dentro de `<Transition name="composicao" mode="out-in">`.
Quando o estado `composicaoAtual` muda, o componente antigo sai e, depois que
sua transição termina, o novo componente entra.

O valor `out-in` determina essa ordem sequencial: primeiro a saída, depois a
entrada. A barra superior fica fora da transição e permanece montada durante
a troca.

As classes de transição seguem o nome `composicao`:

- Na entrada, `composicao-enter-from` começa invisível e deslocada 40 px para
  cima. O estado final é a opacidade e a posição normais do componente.
- Na saída, o estado final de `composicao-leave-to` fica invisível e deslocado
  40 px para baixo.
- `composicao-enter-active` e `composicao-leave-active` animam `opacity` e
  `transform` durante `0.4s`, com a curva `ease`.

Em termos de CSS, o movimento principal é:

```css
.composicao-enter-from {
  opacity: 0;
  transform: translateY(-40px);
}

.composicao-leave-to {
  opacity: 0;
  transform: translateY(40px);
}
```

O Vue não anima o conteúdo por conta própria: ele alterna as classes de entrada
e saída, e o CSS define os valores intermediários. Com `mode="out-in"`, o
próximo componente só é montado depois da saída do atual.

## Entrada da abertura

[`Abertura.vue`](../src/app/components/Abertura.vue) anima a logo e a ação com
`@keyframes`. A duração é compartilhada pela variável `--duracao-entrada`,
definida como `700ms`.

### Logo

A animação `entrada-logo` começa imediatamente quando a abertura é montada:

1. Em `0%`, a logo está invisível e em escala `0`.
2. Em `60%` dos `700ms` (420 ms), está visível e chega à escala `1.8`.
3. Em `80%` (560 ms), volta à escala `1`.
4. De `80%` até `100%`, permanece visível no tamanho normal.

A curva `ease-out` desacelera o movimento perto do fim. O valor `both` em
`animation-fill-mode` aplica o primeiro quadro durante um eventual atraso e
mantém o último quadro depois da execução. Assim, a logo fica invisível no
início e permanece visível ao terminar.

### Ação

A ação usa os mesmos `700ms` de duração, mas espera outros `700ms` antes de
começar. Seu atalho `animation` equivale a:

```css
animation: entrada-acao 700ms ease-out 700ms both;
```

A ordem dos valores é nome dos quadros, duração, curva, atraso e modo de
preenchimento. O atraso faz a ação começar quando a animação da logo termina;
logo e ação são elementos independentes, mas suas animações ficam sequenciadas
por esse atraso.

Os quadros de `entrada-acao` fazem a ação descer de cima da tela, crescer,
ultrapassar a posição de repouso e voltar. Ela começa invisível, com escala
`0` e deslocamento `calc(-100vh - 100%)`; em `60%`, está visível, em escala
`4` e ultrapassa a posição; em `80%`, recua; e termina visível, na posição
normal, com escala `2`. Como começa após o atraso de `700ms` e dura mais
`700ms`, a sequência completa leva `1.4s` desde a montagem da abertura.

## Barra superior: botão e redistribuição do espaço

Em [`BarraSuperior.vue`](../src/app/components/BarraSuperior.vue), há duas
transições relacionadas, mas independentes:

1. `<Transition name="voltar">` anima a opacidade e a escala do controle
   Voltar. Ao entrar, vai de invisível e escala `0` ao estado normal; ao sair,
   faz o caminho inverso. A duração é `0.3s`, com curva `ease`.
2. A grade `.barra` anima `grid-template-columns` durante `0.3s`. A célula do
   Voltar continua existindo no layout mesmo quando o botão não está montado.

Sem Voltar, a primeira coluna é `minmax(0, 0fr)` e as outras três usam uma
fração igual do espaço disponível. Com Voltar, a primeira coluna passa a
`minmax(0, 1fr)`, igualando as quatro colunas. Assim, a entrada ou saída do
botão e a redistribuição do espaço ocorrem ao mesmo tempo. A célula usa
`overflow: hidden` para conter o conteúdo durante a abertura e o fechamento.

Essa distinção importa: `transform: scale(0)` muda a aparência do botão, mas
não reduz por si só o espaço reservado pelo layout. A transição da grade é que
anima esse espaço e reduz o deslocamento repentino dos controles vizinhos.

## Movimento reduzido

As três áreas consultam `prefers-reduced-motion: reduce`:

- Em `App.vue` e `BarraSuperior.vue`, as transições são reduzidas a
  `0.01ms`, mantendo os estados de entrada e saída sem movimento perceptível.
- Em `Abertura.vue`, as animações são desativadas. A logo aparece no estado
  normal, e a ação aparece na escala final `2`, sem esperar pelo atraso.

Essa preferência permite que pessoas que configuraram o sistema para reduzir
movimentos recebam a mesma interface com menos animação.

## Resumo dos tempos

| Área           | Efeito                  | Duração | Atraso  |
| -------------- | ----------------------- | ------- | ------- |
| Composição     | Fade + deslocamento     | `0.4s`  | Nenhum  |
| Logo           | Aparece, cresce e volta | `700ms` | Nenhum  |
| Ação           | Desce, cresce e recua   | `700ms` | `700ms` |
| Botão Voltar   | Fade + escala           | `0.3s`  | Nenhum  |
| Grade superior | Redistribui colunas     | `0.3s`  | Nenhum  |

As animações da abertura são executadas quando o componente é montado. As
transições da composição e do botão Voltar são acionadas quando seus estados
ou condições de renderização mudam.
