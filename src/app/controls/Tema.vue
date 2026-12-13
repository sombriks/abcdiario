<script setup>
import { computed, defineProps } from 'vue'
import Card from '../elements/Card.vue'
import { useActiveTheme } from '../composables/useActiveTheme.js'
import Letra from './Letra.vue'
import Pilula from '../elements/Pilula.vue'
import Icone from '../elements/Icone.vue'

const { atual } = useActiveTheme()

const props = defineProps({ tema: String })
const selecionado = computed(() => props.tema === atual.value)
</script>
<template>
  <Card :tema="props.tema" background="var(--bg)" @click="atual = props.tema">
    <div class="previa">
      <Letra valor="L" />
      <Letra valor="E" />
      <Letra valor="T" />
      <div><Pilula categoria="palavra" /></div>
      <div><Pilula categoria="substantivo" /></div>
      <div><Pilula categoria="verbo" /></div>
      <div><Pilula categoria="adjetivo" /></div>
      <div><Pilula categoria="adverbio" /></div>
      <div><Pilula categoria="incomum" /></div>
      <div><Pilula categoria="desconhecida" /></div>
      <div><Icone categoria="tempo" /></div>
      <div><Icone categoria="objetivo" /></div>
    </div>
  </Card>
</template>
<style scoped>
.previa {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
}

.previa > :nth-child(1) {
  transform: rotate(-12deg) translateY(-0.2rem) translateX(-0.5rem);
}

.previa > :nth-child(2) {
  transform: rotate(-4deg) translateX(-0.2rem);
}

.previa > :nth-child(3) {
  transform: rotate(12deg) translateY(0.2rem) translateX(-0.5rem);
}

.previa > :nth-child(4) {
  transform: rotate(6deg) translateX(-0.5rem);
}

.previa > :nth-child(5) {
  transform: rotate(-6deg) translateY(0.2rem) translateX(-0.3rem);
}

.previa > :nth-child(6) {
  transform: rotate(10deg) translateY(-0.1rem) translateX(-0.5rem);
}

.previa > :nth-child(7) {
  transform: rotate(-3deg) translateX(-0.5rem);
}

.previa > :nth-child(8) {
  transform: rotate(-8deg) translateY(0.1rem) translateX(-0.3rem);
}

.previa > :nth-child(9) {
  transform: rotate(4deg) translateY(-0.2rem) translateX(-0.5rem);
}

.previa > :nth-child(10) {
  transform: rotate(8deg) translateY(-0.3rem) translateX(-0.5rem);
}

.previa > :nth-child(11) {
  transform: rotate(-12deg) translateY(-0.2rem) translateX(-0.5rem);
}

.previa > :nth-child(12) {
  transform: rotate(10deg) translateY(-0.1rem) translateX(-0.5rem);
}
</style>
