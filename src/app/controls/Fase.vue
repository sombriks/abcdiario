<script setup>
import { computed, defineEmits, defineProps } from 'vue'
import Card from '../elements/Card.vue'
import Icone from '../elements/Icone.vue'

/** @typedef {import('../composables/useActiveStage.js').Fase} Fase */
/** @type {{fase:Fase}} */
const props = defineProps({
  fase: {
    required: true,
    type: Object,
  },
})

defineEmits(['selecionada'])

const coresPorCategoria = {
  substantivo: 'var(--substantive)',
  verbo: 'var(--verb)',
  adjetivo: 'var(--adjective)',
  adverbio: 'var(--adverb)',
  palavra: 'var(--any-word)',
  desconhecida: 'var*(--unknown)',
}

const background = computed(() => {
  if (!props.fase.liberada) {
    return coresPorCategoria.desconhecida
  }
  const cores =
    props.fase?.missoes?.map((missao) => {
      return coresPorCategoria[missao.categoria]
    }) ?? []

  if (cores.length === 0) {
    return 'var(--bg-card)'
  }
  if (cores.length === 1) {
    cores.push(cores[0])
  }
  return `linear-gradient(80deg, ${cores.join(', ')})`
})
</script>

<template>
  <Card @click="$emit('selecionada', props.fase)" :background>
    <div class="miolo">
      <div>
        <h1>
          <span v-if="props.fase.liberada">{{ props.fase.id }}</span>
          <Icone v-else categoria="desbloqueio" />
        </h1>
      </div>
      <div v-if="props.fase.liberada">
        <div v-for="c in props.fase.missoes" :key="c.categoria">
          <Icone :categoria="c.categoria" />
        </div>
      </div>
    </div>
  </Card>
</template>

<style scoped>
div {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.2rem;
}

.miolo {
  flex-direction: column;
}
</style>
