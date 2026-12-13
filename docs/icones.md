# Ícones

Este catálogo registra símbolos Unicode como uma primeira opção para os
ícones do ABC Diário. Eles são caracteres de texto, não imagens SVG: a forma
final depende da fonte e do sistema em que o jogo estiver aberto.

Os nomes em **mnemônico** abaixo servem para identificar cada símbolo neste
documento. Ainda não são nomes de componentes, arquivos ou propriedades do
código. Os significados confirmados pelas [regras](regras.md) estão separados
das propostas visuais listadas na [arquitetura](arquitetura.md).

## Símbolos com significado definido

Cada item apresenta o mnemônico, o glifo, o ponto de código Unicode e a
entidade numérica HTML. Além dos significados registrados nas regras, esta
seção inclui as decisões de interface definidas para vitória, derrota e
configurações. Os glifos são aproximações tipográficas dos ícones dos mockups,
não reproduções exatas das ilustrações.

- **estrela** — `☆` (`U+2606`, `&#x2606;`): representa qualquer palavra
  válida e também aparece como objetivo de fase.
- **cubo** — `▣` (`U+25A3`, `&#x25A3;`): representa substantivos e o recurso
  correspondente. O quadrado é uma aproximação simples de um bloco; não é uma
  ilustração tridimensional.
- **raio** — `⚡︎` (`U+26A1 U+FE0E`, `&#x26A1;&#xFE0E;`): representa verbos.
  O seletor `U+FE0E` solicita apresentação como texto, mas algumas fontes
  podem ignorá-lo e mostrar o glifo em estilo de emoji.
- **flor** — `❀` (`U+2740`, `&#x2740;`): representa adjetivos. A cor roxa
  indicada nas regras pode ser aplicada pelo tema, se necessário.
- **bússola** — `✥` (`U+2725`, `&#x2725;`): representa advérbios. É uma
  aproximação de rosa dos ventos; a cor verde pode ser aplicada pelo tema.
- **diamante** — `◇` (`U+25C7`, `&#x25C7;`): indica uma palavra rara. O
  símbolo Unicode é monocromático; não reproduz o diamante multicolorido do
  mockup.
- **relógio** — `◷` (`U+25F7`, `&#x25F7;`): representa o limite de tempo e
  acompanha os temporizadores. O glifo é um círculo com um quadrante
  preenchido; funciona como mnemônico abstrato, não como relógio literal.
- **cadeado** — `🔒︎` (`U+1F512 U+FE0E`, `&#x1F512;&#xFE0E;`): representa
  uma entrada ou fase bloqueada. O seletor solicita apresentação como texto;
  o resultado ainda pode variar conforme fonte e plataforma.
- **coroa** — `♛` (`U+265B`, `&#x265B;`): representa a vitória e aparece no
  título do diálogo de Vitória. O glifo é uma dama de xadrez usada como
  aproximação de uma coroa.
- **coração partido** — `💔︎` (`U+1F494 U+FE0E`, `&#x1F494;&#xFE0E;`):
  representa a derrota. O seletor solicita apresentação como texto, mas pode
  ser ignorado pela fonte ou plataforma.
- **som** — `🔊︎` (`U+1F50A U+FE0E`, `&#x1F50A;&#xFE0E;`): indica som ativo.
  O seletor solicita apresentação como texto, mas pode ser ignorado.
- **som bloqueado** — `🔇︎` (`U+1F507 U+FE0E`, `&#x1F507;&#xFE0E;`):
  indica som desativado; é a variante sem áudio do ícone de som.
- **livro** — `📖︎` (`U+1F4D6 U+FE0E`, `&#x1F4D6;&#xFE0E;`): livro aberto
  que identifica o dicionário. O seletor solicita apresentação como texto,
  mas pode ser ignorado pela fonte ou plataforma.
- **configurações** — `⚙︎` (`U+2699 U+FE0E`, `&#x2699;&#xFE0E;`):
  representa o acesso às configurações. O seletor solicita apresentação como
  texto, mas pode ser ignorado.
- **paleta de cores** — `🎨︎` (`U+1F3A8 U+FE0E`, `&#x1F3A8;&#xFE0E;`):
  identifica a seleção de temas no card da tela de configurações. O seletor
  solicita apresentação como texto, mas pode ser ignorado pela plataforma.
- **iniciar** — `▷` (`U+25B7`, `&#x25B7;`): indica iniciar o jogo ou uma
  ação. O triângulo apontado para a direita é uma aproximação do símbolo de
  reprodução.
- **avançar** — `→` (`U+2192`, `&#x2192;`): indica prosseguir para a próxima
  etapa ou avançar.
- **tentar novamente** — `↻` (`U+21BB`, `&#x21BB;`): indica repetir uma
  tentativa ou reiniciar uma ação.
- **voltar** — `←` (`U+2190`, `&#x2190;`): indica retornar à composição ou
  etapa anterior.

Nas regras, os objetivos concluídos e não concluídos também aparecem acesos ou
apagados. Essa diferença deve continuar perceptível sem depender somente da
cor: por exemplo, usando contraste, contorno ou um rótulo acessível.

## Símbolos candidatos da arquitetura

Estes ícones aparecem no levantamento da arquitetura, mas ainda não têm um
significado de jogo definido. Os mnemônicos e glifos abaixo são propostas para
discussão, não compromissos de interface:

- **alvo** — `◎` (`U+25CE`, `&#x25CE;`): sugestão para identificar os
  objetivos.

## Uso e acessibilidade

Entidades como `&#x2606;` podem ser escritas diretamente no HTML, mas em uma
interpolação Vue (`{{ ... }}`) são exibidas literalmente. Nesse caso, use o
caractere Unicode ou seu escape JavaScript, como `'\u2606'`. O seletor de
apresentação `U+FE0E` pode acompanhar símbolos com apresentação de emoji para
solicitar sua forma textual, embora nem toda fonte ou plataforma o respeite.

Como a aparência e a largura podem variar entre fontes, convém testar os
glifos nos dispositivos atendidos e não usá-los como única informação de um
controle. Um ícone informativo precisa de um nome acessível; se for decorativo,
pode ser ocultado das tecnologias assistivas. Os glifos também podem receber
cor via CSS, mas forma, texto e estado não devem depender apenas da cor.

Esta lista é inicial. Se algum símbolo ficar ambíguo ou variar demais entre
plataformas, poderá ser substituído por um ícone vetorial ou por outro
caractere Unicode sem mudar o significado definido nas regras.

## Consulta rápida

Copie o símbolo diretamente da coluna **Símbolo**, use a entidade HTML em
HTML, ou use o escape JavaScript em uma string ou interpolação Vue. Os itens
sem significado definido nas regras ou nas decisões de interface permanecem
como propostas.

| Mnemônico        | Símbolo | Descrição curta          | Entidade HTML       | Escape JavaScript       |
| ---------------- | ------- | ------------------------ | ------------------- | ----------------------- |
| estrela          | ☆       | Palavra válida; objetivo | `&#x2606;`          | `\u2606`                |
| cubo             | ▣       | Substantivo; recurso     | `&#x25A3;`          | `\u25A3`                |
| raio             | ⚡︎      | Verbo                    | `&#x26A1;&#xFE0E;`  | `\u26A1\uFE0E`          |
| flor             | ❀       | Adjetivo                 | `&#x2740;`          | `\u2740`                |
| bússola          | ✥       | Advérbio                  | `&#x2725;`          | `\u2725`                |
| diamante         | ◇       | Palavra rara             | `&#x25C7;`          | `\u25C7`                |
| relógio          | ◷       | Temporizador             | `&#x25F7;`          | `\u25F7`                |
| cadeado          | 🔒︎      | Fase bloqueada           | `&#x1F512;&#xFE0E;` | `\u{1F512}\uFE0E`       |
| livro            | 📖︎      | Dicionário               | `&#x1F4D6;&#xFE0E;` | `\u{1F4D6}\uFE0E`       |
| alvo             | ◎       | Objetivos (proposta)     | `&#x25CE;`          | `\u25CE`                |
| coroa            | ♛       | Vitória                  | `&#x265B;`          | `\u265B`                |
| coração partido  | 💔︎      | Derrota                  | `&#x1F494;&#xFE0E;` | `\u{1F494}\uFE0E`       |
| som              | 🔊︎      | Som ativo                | `&#x1F50A;&#xFE0E;` | `\u{1F50A}\uFE0E`       |
| som bloqueado    | 🔇︎      | Som desativado           | `&#x1F507;&#xFE0E;` | `\u{1F507}\uFE0E`       |
| configuração     | ⚙︎       | Configurações            | `&#x2699;&#xFE0E;`  | `\u2699\uFE0E`          |
| paleta de cores  | 🎨︎      | Seleção de temas         | `&#x1F3A8;&#xFE0E;` | `\u{1F3A8}\uFE0E`       |
| iniciar          | ▷       | Iniciar                  | `&#x25B7;`          | `\u25B7`                |
| avançar          | →       | Avançar                  | `&#x2192;`          | `\u2192`                |
| tentar novamente | ↻       | Repetir tentativa        | `&#x21BB;`          | `\u21BB`                |
| voltar           | ←       | Voltar                   | `&#x2190;`          | `\u2190`                |
