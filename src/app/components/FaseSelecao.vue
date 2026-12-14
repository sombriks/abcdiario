<script setup>
import FaseDesbloqueio from './FaseDesbloqueio.vue'
import Card from '../elements/Card.vue'
import Fase from '../controls/Fase.vue'
import Pilula from '../elements/Pilula.vue'
import { useActiveStage } from '../composables/useActiveStage.js'
import { useActiveComponent } from '../composables/useActiveComponent.js'

const { composicaoAtual } = useActiveComponent()
const { stages, current } = useActiveStage()

function preparaJogo(fase) {
  current.value = fase
  composicaoAtual.value = 'Jogo'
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
          @selecionada="preparaJogo"
        />
      </div>
    </Card>
    <FaseDesbloqueio />
  </div>
</template>

<style scoped>
.grade-fases {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}
</style>
