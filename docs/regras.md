# Regras do jogo

## Navegação e telas

- Na tela inicial, o botão principal abre a seleção de fases. Há também atalhos
  para controlar o som, abrir o dicionário e acessar as configurações.
- As configurações permitem escolher entre quatro temas visuais; uma marca
  indica o tema ativo.

## Dicionário

- O dicionário apresenta palavras descobertas, o progresso geral da coleção e
  contadores por categoria.
- É possível filtrar as palavras por classe e navegar pelo alfabeto, usando
  uma lista ou uma grade de letras.
- Ao selecionar uma palavra, o detalhe mostra sua classe, separação silábica,
  definição e um exemplo de uso.
- Entradas ainda bloqueadas aparecem com um cadeado.
- O número ao lado de cada palavra indica quantas vezes ela foi escrita nas
  partidas.

## Formação de palavras

- O jogador forma palavras selecionando letras da grade em qualquer ordem e
  posição; elas não precisam estar próximas umas das outras.
- Uma palavra válida deve ter no mínimo 3 letras.
- As letras selecionadas ficam marcadas na grade e aparecem no campo da palavra.
- Quando o jogo detecta que o jogador parou de selecionar letras, aguarda
  três segundos. Se outra letra for selecionada nesse intervalo, a contagem
  recomeça. Sem novas seleções após três segundos, a palavra é enviada para
  validação.
- Se a palavra for inválida, o campo é limpo e as letras selecionadas são
  desmarcadas.
- Se a palavra for válida, as letras selecionadas estouram e novas letras
  descem do topo.
- Cada palavra formada com sucesso faz duas coisas: incrementa o saldo da
  sua classe e incrementa o contador daquela palavra específica no
  dicionário.

## Classes de palavras e ícones

As palavras válidas podem pertencer às seguintes classes, representadas pelos
ícones correspondentes:

- Substantivo: ícone de cubo.
- Verbo: ícone de raio.
- Adjetivo: ícone de flor roxa.
- Advérbio: ícone de bússola verde.
- Qualquer palavra válida: estrela.
- Palavra considerada rara: diamante multicolorido.

## Objetivos da fase

Ao entrar na fase, um pop-up apresenta os objetivos e as quantidades
necessárias, indicadas por valores como ×1 ou ×2. Os objetivos podem incluir:

- Estrela: formar palavras válidas de qualquer classe.
- Cubo: formar substantivos.
- Raio: formar verbos.
- Flor: formar adjetivos.
- Bússola: formar advérbios.
- Relógio: cumprir os objetivos dentro do limite de tempo da fase.

O progresso de cada objetivo é mostrado como quantidade alcançada sobre a
quantidade necessária. Cada objetivo atingido fica registrado na fase, mesmo
que os objetivos sejam concluídos em tentativas diferentes. Na seleção de
fases, o ícone correspondente fica aceso quando sua meta já foi alcançada e
apagado enquanto não for atingida. Os ícones representam objetivos, não uma
classificação fixa de uma a três estrelas. O saldo geral de estrelas mostrado
no topo é independente desse indicador.

## Desbloqueio de fases

- Fases bloqueadas podem ser compradas com pontos acumulados de objetivos.
- Cada fase tem um custo predefinido, composto por um ou mais tipos de recursos
  e suas quantidades. O jogador paga a combinação definida para aquela fase.
- Um cadeado aceso indica que a fase está disponível para compra. O pop-up de
  compra mostra o ícone do recurso exigido e sua quantidade. Ao pagar, a fase
  é desbloqueada.
- No exemplo atual, a fase 5 custa ×10 pontos de substantivo.

## Temporizadores

- O temporizador da palavra aparece no card de formação, junto ao ícone de
  relógio. A seleção de letras aguarda três segundos sem novas escolhas antes
  de enviar a palavra para validação.
- O temporizador geral corre durante a fase e é independente do temporizador da
  palavra. É mostrado em um card compacto abaixo da grade, com um ícone de
  relógio e uma barra de progresso. O tempo limite total da fase é de cinco
  minutos.

## Fim da fase

- **Sucesso:** todos os objetivos da fase são atingidos; aparece um pop-up com
  o resultado, os ícones dos objetivos acesos e a opção de avançar.
- **Derrota:** o tempo geral acaba antes de todos os objetivos serem atingidos
  ou, após o estouro das letras, não resta nenhuma combinação de palavra válida
  na grade. O pop-up de derrota mostra o progresso e permite voltar ou tentar
  novamente.
- No pop-up de derrota, os ícones dos objetivos não atingidos aparecem apagados;
  os objetivos concluídos permanecem acesos.

