# [abcdiario][repo]

[repo]: https://github.com/sombriks/abcdiario

Jogo de presente para minha sobrinha Letícia

Palavras-cruzadas diárias.

## Tecnologias

- [node][node] 26 LTS / [nvm][nvm]
- [vue][vue] 3.5
- [vite][vite]
- [prettier][prettier]

[node]: https://nodejs.org/
[nvm]: https://github.com/nvm-sh/nvm
[vue]: https://vuejs.org/
[vite]: https://vite.dev/
[prettier]: https://prettier.io/

## Configuração inicial

```bash
nvm use
echo "{}" > package.json
npm pkg set type=module
npm pkg set private=true
npm pkg set name=abcdiario
npm pkg set 'engines.node=>=26.0.0'
npm i vue
npm i -D vite @vitejs/plugin-vue
npm i -D prettier
npm pkg set --json 'prettier.singleQuote=true'
npm pkg set --json 'prettier.semi=false'
npm pkg set 'scripts.dev=vite --config src/config/vite.config.js'
npm pkg set 'scripts.build=vite build --config src/config/vite.config.js'
npm pkg set 'scripts.preview=vite preview --config src/config/vite.config.js'
npm pkg set 'scripts.format=prettier --write src'
```

## Como rodar em modo desenvolvimento

```bash
npm run dev
```

## O que falta

- Mais palavras no dicionário
- Mais fases
- Instalação da PWA
- Trilha sonora
- Balanceamento de fases e objetivos
- Completar pontuação e desbloqueio de fase
- Ícones em vetor

Como nos outros jogos, fica pra minha sobrinha terminar de fazer, abraço do 
tio!! 
