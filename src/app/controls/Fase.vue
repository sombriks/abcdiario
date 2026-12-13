<script setup>
import Card from '../elements/Card.vue'
import { useActiveComponent } from '../composables/useActiveComponent.js'
import { computed, reactive } from 'vue'
import Icone from '../elements/Icone.vue'

const fase = reactive({
  id: 1,
  liberada: true,
  missoes: [
    { categoria: 'substantivo', quantidade: 6 },
    { categoria: 'verbo', quantidade: 4 },
    { categoria: 'adjetivo', quantidade: 2 },
  ],
})

const coresPorCategoria = {
  substantivo: 'var(--substantive)',
  verbo: 'var(--verb)',
  adjetivo: 'var(--adjective)',
}

const cor = computed(() => {
  const cores =
    fase?.missoes?.map((missao) => {
      return coresPorCategoria[missao.categoria]
    }) ?? []

  if (cores.length === 0) {
    return 'var(--bg-card)'
  }
  if (cores.length === 1) {
    cores.push(cores[0])
  }

  return `linear-gradient(-85deg, ${cores.join(', ')})`
})

const { composicaoAtual } = useActiveComponent()

function preparaJogo() {
  composicaoAtual.value = 'Jogo'
}
</script>
<template>
  <Card @click="preparaJogo()" :background="cor">
    <div class="miolo">
      <div>
        <h1>{{ fase.id }}</h1>
      </div>
      <div v-for="c in fase.missoes" :key="c.categoria">
        <Icone :categoria="c.categoria" />
      </div>
    </div>
  </Card>
</template>
<style scoped>
.miolo {
  display: grid;
  gap: 0.2rem;

  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 4fr 1fr;
}

.miolo > div {
  display: flex;
  justify-content: center;
  align-items: center;
}

.miolo > :first-child {
  grid-column: 1 / -1;
}
</style>
