<script setup>
import { ref } from 'vue'
import Abertura from './components/Abertura.vue'
import BarraSuperior from './components/BarraSuperior.vue'
import SelecaoDeFase from './components/SelecaoDeFase.vue'
import Jogo from './components/Jogo.vue'
import ColecaoPalavras from './components/ColecaoPalavras.vue'
import Configuracoes from './components/Configuracoes.vue'

const composicoes = [
  Abertura,
  SelecaoDeFase,
  Jogo,
  ColecaoPalavras,
  Configuracoes,
]
const composicaoAtual = ref(0)

function avancarComposicao() {
  composicaoAtual.value = (composicaoAtual.value + 1) % composicoes.length
}
</script>

<template>
  <main class="app">
    <div>
      <BarraSuperior />
      <Transition name="composicao" mode="out-in">
        <component
          :is="composicoes[composicaoAtual]"
          :key="composicaoAtual"
          @click="avancarComposicao"
        />
      </Transition>
    </div>
  </main>
</template>

<style scoped>
.app {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: start;
  justify-content: center;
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
