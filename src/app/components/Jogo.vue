<script setup>
import { computed, ref } from 'vue'
import JogoObjetivo from './JogoObjetivo.vue'
import JogoResultado from './JogoResultado.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import { useFase } from '../composables/useFase.js'
import Letra from '../controls/Letra.vue'

const pausado = ref(true)

const { faseAtual } = useFase()

const letras = computed(() => {
  const musica = faseAtual.value?.letra ?? []
  return musica.flatMap((l) => {
    return l.length % 2 ? l.split('').reverse() : l.split('')
  })
})

const missaoAtual = computed(() => {
  return faseAtual.value?.missoes.find((m) => !m.completa)
})
</script>

<template>
  <div class="jogo">
    <Card />
    <Card>
      <template #title>
        <Pilula :categoria="missaoAtual?.categoria" @click="pausado = true">
          {{ missaoAtual?.obtido ?? 0 }} / {{ missaoAtual?.quantidade ?? 0 }}
        </Pilula>
      </template>
      <div class="letras">
        <Letra v-for="l in letras" :key="l" :valor="l" />
      </div>
    </Card>
    <JogoObjetivo v-model:pausado="pausado" />
    <JogoResultado />
  </div>
</template>

<style scoped>
.jogo {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.letras {
  display: grid;
  grid-template-columns: repeat(5, auto);
  gap: 0.5rem;
}
</style>
