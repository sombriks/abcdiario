<script setup>
import { computed, defineEmits, defineProps } from 'vue'
import Card from '../elements/Card.vue'
import Icone from '../elements/Icone.vue'
import { useCategoria } from '../composables/useCategoria.js'

/** @typedef {import('../composables/useFase.js').Fase} Fase */
/** @type {{fase:Fase}} */
const props = defineProps({
  fase: {
    required: true,
    type: Object,
  },
})

defineEmits(['selecionada'])

const { corCategoria } = useCategoria()

const dia = computed(() => String(props.fase?.id).slice(6, 8))

const background = computed(() => {
  if (!props.fase.liberada) {
    return `var(${corCategoria('desconhecida')})`
  }
  const cores =
    props.fase?.missoes?.map((missao) => {
      return `var(${corCategoria(missao.categoria)})`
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
  <Card :background @click="$emit('selecionada', props.fase)">
    <div class="miolo">
      <div>
        <h1>
          <span v-if="props.fase.liberada">{{ dia }}</span>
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
