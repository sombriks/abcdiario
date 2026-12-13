<script setup>
import Abertura from './components/Abertura.vue'
import BarraSuperior from './components/BarraSuperior.vue'
import FaseSelecao from './components/FaseSelecao.vue'
import Jogo from './components/Jogo.vue'
import Dicionario from './components/Dicionario.vue'
import Configuracoes from './components/Configuracoes.vue'
import { useActiveComponent } from './composables/useActiveComponent.js'

const composicoes = {
  Abertura,
  SelecaoDeFase: FaseSelecao,
  Jogo,
  ColecaoPalavras: Dicionario,
  Configuracoes,
}

const { composicaoAtual } = useActiveComponent()
</script>

<template>
  <main class="app">
    <div class="conteudo">
      <BarraSuperior />
      <Transition name="composicao" mode="out-in">
        <component :is="composicoes[composicaoAtual]" :key="composicaoAtual" />
      </Transition>
    </div>
  </main>
</template>

<style scoped>
.app {
  display: flex;
  align-items: start;
  justify-content: center;
}

.conteudo {
  width: min(95vw, 27rem);
}
.composicao-enter-active,
.composicao-leave-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.composicao-enter-from {
  opacity: 0;
  transform: translateY(-40px);
}

.composicao-leave-to {
  opacity: 0;
  transform: translateY(40px);
}

@media (prefers-reduced-motion: reduce) {
  .composicao-enter-active,
  .composicao-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>
