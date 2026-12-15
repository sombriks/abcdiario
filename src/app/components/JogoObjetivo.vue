<script setup>
import { defineModel } from 'vue'
import Card from '../elements/Card.vue'
import Icone from '../elements/Icone.vue'
import Botao from '../elements/Botao.vue'
import FundoDialogo from '../elements/FundoDialogo.vue'
import Pilula from '../elements/Pilula.vue'
import { useActiveStage } from '../composables/useActiveStage.js'

const visivel = defineModel('pausado', { type: Boolean, required: true })

const { current } = useActiveStage()
</script>

<template>
  <FundoDialogo :visivel>
    <Card>
      <template #title
        ><Pilula categoria="objetivo">{{ current?.id }}</Pilula>
      </template>
      <div class="corpo">
        <div
          class="objetivos"
          v-for="obj in current?.missoes"
          :key="obj.categoria"
        >
          <Pilula :categoria="obj.categoria">x {{ obj.quantidade }}</Pilula>
        </div>
        <div>
          <Botao @click="visivel = false">
            <Icone categoria="iniciar" />
          </Botao>
        </div>
      </div>
    </Card>
  </FundoDialogo>
</template>

<style scoped>
div {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
}
.corpo {
  flex-direction: column;
  min-width: min(80vw, 15rem);
  padding: 1rem;
}

.objetivos {
  transform: scale(1.5);
}
</style>
