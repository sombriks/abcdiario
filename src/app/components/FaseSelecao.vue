<script setup>
import { ref } from 'vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Fase from '../controls/Fase.vue'
import FaseDesbloqueio from './FaseDesbloqueio.vue'
import { useFase } from '../composables/useFase.js'
import { useComponente } from '../composables/useComponente.js'

const faseBloqueada = ref(null)

const { composicaoAtual } = useComponente()
const { diarioFases, fases, faseAtual } = useFase()

/** @typedef {import('../composables/useFase.js').Fase} Fase */
/** @param {Fase} fase */
function preparaFase(fase) {
  if (!fase.liberada) {
    faseBloqueada.value = fase
  } else {
    faseAtual.value = fase
    composicaoAtual.value = 'Jogo'
  }
}
</script>

<template>
  <div>
    <Card v-for="d in diarioFases" :key="d.grupo">
      <template #title>
        <Pilula categoria="palavra">{{ d.grupo }}</Pilula>
      </template>
      <div class="diario-fases">
        <Fase
          v-for="stg in d.fases"
          :key="stg.id"
          :fase="stg"
          @selecionada="preparaFase"
        />
      </div>
    </Card>
    <FaseDesbloqueio v-model="faseBloqueada" />
  </div>
</template>

<style scoped>
.diario-fases {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}
</style>
