<script setup>
import { defineModel } from 'vue'
import Card from '../elements/Card.vue'
import Icone from '../elements/Icone.vue'
import Botao from '../elements/Botao.vue'
import FundoDialogo from '../elements/FundoDialogo.vue'
import Pilula from '../elements/Pilula.vue'
import { useFase } from '../composables/useFase.js'

const visivel = defineModel('pausado', { type: Boolean, required: true })

const { faseAtual } = useFase()
</script>

<template>
  <FundoDialogo :visivel>
    <Card>
      <template #title
        ><Pilula categoria="objetivo">{{ faseAtual?.id }}</Pilula>
      </template>
      <div class="corpo">
        <div
          v-for="obj in faseAtual?.missoes"
          :key="obj.categoria"
          class="objetivos"
        >
          <Pilula :categoria="obj.categoria">x {{ obj.quantidade }}</Pilula>
        </div>
        <div>
          <Botao @click="visivel = false" categoria="iniciar">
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
