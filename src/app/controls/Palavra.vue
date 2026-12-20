<script setup>
import { computed } from 'vue'
import Pilula from '../elements/Pilula.vue'
import { useDicionario } from '../composables/useDicionario.js'

const props = defineProps({
  palavra: { type: String },
})

const { buscaPalavra } = useDicionario()

const categoria = computed(() => {
  return buscaPalavra(props.palavra)?.categoria || 'desconhecida'
})
</script>

<template>
  <Pilula :categoria>
    <strong>{{ props.palavra || ' - ' }}</strong>
  </Pilula>
</template>

<style scoped>
strong {
  font-size: 1.5rem;
}
</style>
