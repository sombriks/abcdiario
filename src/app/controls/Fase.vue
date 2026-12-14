<script setup>
import { computed, defineProps } from 'vue'
import Card from '../elements/Card.vue'
import Icone from '../elements/Icone.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'
import { useActiveStage } from '../composables/useActiveStage.js'

const props = defineProps({
  fase: {
    required: true,
    type: Object,
  },
})

const coresPorCategoria = {
  substantivo: 'var(--substantive)',
  verbo: 'var(--verb)',
  adjetivo: 'var(--adjective)',
  adverbio: 'var(--adverb)',
  palavra: 'var(--any-word)',
}

const cor = computed(() => {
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

const { composicaoAtual } = useActiveComponent()
const { current } = useActiveStage()

function preparaJogo() {
  current.value = props.fase
  composicaoAtual.value = 'Jogo'
}
</script>
<template>
  <Card @click="preparaJogo()" :background="cor">
    <div class="miolo">
      <div>
        <h1>{{ props.fase.id }}</h1>
      </div>
      <div>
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

.miolo > :first-child {
  grid-column: 1 / -1;
}
</style>
