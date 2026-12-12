<script setup>
import Voltar from '../controls/Voltar.vue'
import Som from '../controls/Som.vue'
import Dicionario from '../controls/Dicionario.vue'
import Configuracao from '../controls/Configuracao.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'

const { composicaoAtual } = useActiveComponent()
</script>
<template>
  <div class="barra">
    <Transition name="voltar">
      <Voltar
        v-if="composicaoAtual !== 'Abertura'"
        @click="composicaoAtual = 'Abertura'"
      />
    </Transition>
    <Som />
    <Dicionario @click="composicaoAtual = 'ColecaoPalavras'" />
    <Configuracao @click="composicaoAtual = 'Configuracoes'" />
  </div>
</template>
<style scoped>
.barra {
  gap: 1rem;
  display: flex;
  justify-content: space-around;
  margin-bottom: 2rem;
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
  .voltar-enter-active,
  .voltar-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>
