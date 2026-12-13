<script setup>
import BotaoVoltar from '../controls/BotaoVoltar.vue'
import BotaoSom from '../controls/BotaoSom.vue'
import BotaoDicionario from '../controls/BotaoDicionario.vue'
import BotaoConfiguracao from '../controls/BotaoConfiguracao.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'

const { composicaoAtual } = useActiveComponent()
</script>
<template>
  <div class="barra" :class="{ 'tem-voltar': composicaoAtual !== 'Abertura' }">
    <div class="celula">
      <Transition name="voltar">
        <BotaoVoltar v-if="composicaoAtual !== 'Abertura'" />
      </Transition>
    </div>
    <div class="celula"><BotaoDicionario /></div>
    <div class="celula"><BotaoConfiguracao /></div>
    <div class="celula"><BotaoSom /></div>
  </div>
</template>
<style scoped>
.barra {
  display: grid;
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
