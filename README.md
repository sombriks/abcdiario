# [abcdiario][repo]

[repo]: https://github.com/sombriks/abcdiario

Jogo de presente para minha sobrinha Letícia

## Tecnologias

- [node][node] 26 LTS / [nvm][nvm]
- [vue][vue] 3.5
- [vite][vite]

[node]: https://nodejs.org/
[nvm]: https://github.com/nvm-sh/nvm
[vue]: https://vuejs.org/
[vite]: https://vite.dev/

## Configuração inicial

```bash
nvm use
echo "{}" > package.json
npm pkg set type=module
npm pkg set private=true
npm pkg set name=abcdiario
npm i vue
npm i -D vite @vitejs/plugin-vue
npm pkg set 'scripts.dev=vite --config src/config/vite.config.js'
npm pkg set 'scripts.build=vite build --config src/config/vite.config.js'
npm pkg set 'scripts.preview=vite preview --config src/config/vite.config.js'
```

## Como rodar em modo desenvolvimento

```bash
npm run dev
```

## Motas
