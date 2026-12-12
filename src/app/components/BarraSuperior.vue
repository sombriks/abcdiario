<script setup>
import Voltar from '../controls/Voltar.vue'
import Som from '../controls/Som.vue'
import Dicionario from '../controls/Dicionario.vue'
import Configuracao from '../controls/Configuracao.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'

const { composicaoAtual } = useActiveComponent()
</script>
<template>
  <div class="barra" :class="{ 'tem-voltar': composicaoAtual !== 'Abertura' }">
    <div class="celula celula-voltar">
      <Transition name="voltar">
        <Voltar v-if="composicaoAtual !== 'Abertura'" />
      </Transition>
    </div>
    <div class="celula"><Som /></div>
    <div class="celula"><Dicionario /></div>
    <div class="celula"><Configuracao /></div>
  </div>
</template>
<style scoped>
.barra {
  display: grid;
  width: min(90vw, 30rem);
  grid-template-columns: minmax(0, 0fr) repeat(3, minmax(0, 1fr));
  transition: grid-template-columns 0.3s ease;
  margin-bottom: 2rem;
}

.barra.tem-voltar {
  grid-template-columns: minmax(0, 1fr) repeat(3, minmax(0, 1fr));
}

.celula {
  display: flex;
  justify-content: center;
  min-width: 0;
}

.celula-voltar {
  overflow: hidden;
}

.voltar-enter-active,
.voltar-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.voltar-enter-from,
.voltar-leave-to {
  opacity: 0;
  transform: scale(0);
}

@media (prefers-reduced-motion: reduce) {
  .barra,
  .voltar-enter-active,
  .voltar-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>
