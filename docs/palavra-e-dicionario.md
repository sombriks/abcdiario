# Palavras e Dicionário

Este documento descreve como preparar os arrays `letra` das fases diárias
e como incluir palavras no dicionário do jogo.

## Array `letra` das fases

Cada fase diária fica em
`src/public/fases/AAAA/MM/DD.json`. O campo `letra` contém a seleção de
palavras associada à fase, não versos ou trechos da música.

### Preparação

1. Processar cada fonte separadamente e gravar o resultado no JSON do mesmo
   dia.
2. Não manter letras completas protegidas por direitos autorais no
   repositório. Se arquivos TXT forem mantidos como marcadores, deixá-los
   vazios; o conteúdo deve ser processado localmente e descartado.
3. Preservar os demais campos do JSON, como `id`, `missoes` e `custos`.

### Regras de filtragem

- Separar palavras da pontuação e descartar números, pontuação isolada e
  outros itens que não sejam palavras.
- Remover palavras com menos de três letras.
- Remover formas hifenizadas por completo.
- Remover nomes próprios, como nomes de pessoas, lugares, marcas e personagens.
- Remover termos que não sejam palavras do português. Em casos duvidosos,
  conferir uma fonte lexical confiável; não descartar uma palavra válida
  apenas por ela não existir no dicionário do jogo.
- Preservar acentos, grafia e flexão tal como aparecem na fonte. Não lematizar
  as palavras do array.
- Deduplicar dentro de cada dia sem diferenciar maiúsculas de minúsculas,
  preservando a primeira forma encontrada e sua ordem. A mesma palavra pode
  aparecer em fases de dias diferentes.

## Inclusão no dicionário

O dicionário fica em `src/public/dicionario.json`. Antes de criar um registro,
conferir se o verbete ou alguma forma alternativa já existe; se existir,
atualizar o registro existente em vez de duplicá-lo.

### Regras para verbetes e alternativas

- Verbos: usar o infinitivo como `verbete`. Flexões podem constar em
  `formasAlternativas`, seguindo o padrão dos registros existentes.
- Substantivos: usar o singular masculino como `verbete` quando houver par
  de gênero. Incluir o plural e a forma feminina em `formasAlternativas`.
- Substantivos sem forma masculina natural devem manter a forma de entrada
  usual; não inventar um masculino.
- Para outras classes gramaticais, seguir a convenção dos registros
  existentes e usar a categoria correta.
- Atribuir um `id` único, seguindo a sequência já existente.
- Preencher `silabas` com a separação silábica correta, mantendo a grafia e
  os acentos do verbete.

### Campos desta rodada de inclusão

Na rodada de enriquecimento discutida para as palavras das fases, não é
necessário preencher `descricao` nem `exemplo`; deixá-los vazios nos novos
registros. Também não adicionar a marca `incomum` nem fazer julgamentos de
raridade sem necessidade. Essas regras não autorizam apagar ou alterar esses
campos nos registros existentes.

## Verificação antes de concluir

- Confirmar que cada JSON diário é válido, tem o `id` esperado e mantém os
  demais campos.
- Conferir que `letra` contém somente palavras alfabéticas com pelo menos
  três letras e sem duplicatas ignorando caixa.
- Confirmar que os IDs do dicionário são únicos e que nenhum verbete ou forma
  alternativa está duplicado.
- Revisar categoria e separação silábica dos novos registros.
- Executar `npm run build` após alterações nos dados.
