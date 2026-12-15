<script setup>
import { ref } from 'vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Fase from '../controls/Fase.vue'
import FaseDesbloqueio from './FaseDesbloqueio.vue'
import { useActiveStage } from '../composables/useActiveStage.js'
import { useActiveComponent } from '../composables/useActiveComponent.js'

const faseBloqueada = ref(null)

const { composicaoAtual } = useActiveComponent()
const { stages, current } = useActiveStage()

/** @typedef {import('../composables/useActiveStage.js').Fase} Fase */
/** @param {Fase} fase */
function preparaFase(fase) {
  if (!fase.liberada) {
    faseBloqueada.value = fase
  } else {
    current.value = fase
    composicaoAtual.value = 'Jogo'
  }
}
</script>

<template>
  <div>
    <Card>
      <template #title>
        <Pilula categoria="palavra">x 0</Pilula>
      </template>
      <div class="grade-fases">
        <Fase
          :fase="stg"
          :key="stg.id"
          v-for="stg in stages"
          @selecionada="preparaFase"
        />
      </div>
    </Card>
    <FaseDesbloqueio v-model="faseBloqueada" />
  </div>
</template>

<style scoped>
.grade-fases {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}
</style>
