<script setup>
import { ref } from 'vue'
import Card from '../elements/Card.vue'
import Icone from '../elements/Icone.vue'
import Botao from '../elements/Botao.vue'
import FundoDialogo from '../elements/FundoDialogo.vue'
import Pilula from '../elements/Pilula.vue'

const visivel = ref(true)
</script>

<template>
  <FundoDialogo :visivel>
    <Card>
      <template #title><Pilula categoria="objetivo" /> </template>
      <Botao @click="visivel = false">
        <Icone categoria="iniciar" />
      </Botao>
    </Card>
  </FundoDialogo>
</template>

<style scoped></style>
