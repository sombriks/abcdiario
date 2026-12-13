<script setup>
import { computed, defineProps } from 'vue'
import Card from '../elements/Card.vue'
import { useActiveTheme } from '../composables/useActiveTheme.js'
import Letra from './Letra.vue'
import Pilula from '../elements/Pilula.vue'

const { atual } = useActiveTheme()

const props = defineProps({ tema: String })
const selecionado = computed(() => props.tema === atual.value)
</script>
<template>
  <Card :tema="props.tema" background="var(--bg)" @click="atual = props.tema">
    <div class="previa">
      <Letra valor="A" />
      <Letra valor="B" />
      <Letra valor="C" />
      <div></div>
      <div>
        <Pilula>&#x2606;</Pilula>
      </div>
      <div></div>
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
  transform: rotate(-20deg) translateY(-0.5rem);
}

.previa > :nth-child(3) {
  transform: rotate(20deg) translateY(0.5rem);
}

.previa > :nth-child(5) {
  transform: rotate(-10deg) translateY(0.5rem) translateX(-0.5rem);
}
</style>
