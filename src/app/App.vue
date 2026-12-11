<script setup>
import Abertura from './components/Abertura.vue'
import BarraSuperior from './components/BarraSuperior.vue'
import SelecaoDeFase from './components/SelecaoDeFase.vue'
import Jogo from './components/Jogo.vue'
import Dicionario from './components/Dicionario.vue'
import Configuracoes from './components/Configuracoes.vue'
import DetalheDaPalavra from './components/DetalheDaPalavra.vue'
import ObjetivosDaFase from './components/ObjetivosDaFase.vue'
import ResultadoDaFase from './components/ResultadoDaFase.vue'
import CompraDeFase from './components/CompraDeFase.vue'
</script>

<template>
  <main class="app">
    <div>
      <Abertura />
      <BarraSuperior />
      <SelecaoDeFase />
      <Jogo />
      <Dicionario />
      <Configuracoes />
      <!-- overlays / dialogs -->
      <DetalheDaPalavra />
      <ObjetivosDaFase />
      <ResultadoDaFase />
      <CompraDeFase />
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
</style>
