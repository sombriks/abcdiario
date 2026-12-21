<script setup>
import { computed, ref, watch } from 'vue'
import JogoObjetivo from './JogoObjetivo.vue'
import JogoResultado from './JogoResultado.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Letra from '../elements/Letra.vue'
import Palavra from '../controls/Palavra.vue'
import Tempo from '../controls/Tempo.vue'
import { useFase } from '../composables/useFase.js'
import { useDicionario } from '../composables/useDicionario.js'
import { usePontuacao } from '../composables/usePontuacao.js'
import { useSom } from '../composables/useSom.js'

const pausado = ref(true)
const tempoFase = ref(300)
const tempoPalavra = ref(0)
const revisaoTempoPalavra = ref(0)
const letras = ref([])
const letrasSelecionadas = ref([])

const { faseAtual } = useFase()
const { creditar } = usePontuacao()
const { buscaPalavra, descobertaPalavra } = useDicionario()
const { tocar } = useSom()

const letrasNaTela = computed(() => {
  if (letras.value.length > 35) return letras.value.slice(0, 35)
  return letras.value
})

const palavra = computed(() => {
  const letrasPorId = new Map(letras.value.map(({ id, valor }) => [id, valor]))
  return letrasSelecionadas.value
    .map((id) => letrasPorId.get(id) ?? '')
    .join('')
})

const missaoAtual = computed(() => {
  return faseAtual.value?.missoes?.find((m) => !m.completa)
})

function selecionarLetra(letra) {
  if (pausado.value || letrasSelecionadas.value.includes(letra.id)) {
    return
  }

  letrasSelecionadas.value.push(letra.id)
  tempoPalavra.value = 3
  revisaoTempoPalavra.value++
}

function verificaPalavra() {
  const p = buscaPalavra(palavra.value)
  if (p) {
    void tocar('acerto')
    creditar(p.categoria)
    descobertaPalavra(p.verbete)
    const missao = faseAtual.value.missoes.find(
      (m) => m.categoria === p.categoria || m.categoria === 'palavra',
    )
    if (missao) {
      if (!missao.obtido) missao.obtido = 1
      else missao.obtido += 1
      if (missao.quantidade <= missao.obtido) missao.completa = true
    }
    const idsRemovidos = new Set(letrasSelecionadas.value)
    letras.value = letras.value.filter(({ id }) => !idsRemovidos.has(id))
  } else {
    void tocar('erro')
  }

  letrasSelecionadas.value = []
}

watch(
  () => [faseAtual.value, faseAtual.value?.id, faseAtual.value?.letra],
  ([, , musica]) => {
    let id = 0
    letras.value = (musica ?? []).flatMap((letra) => {
      const caracteres =
        letra.length % 2 ? letra.split('').reverse() : letra.split('')
      return caracteres.map((valor) => ({ id: id++, valor }))
    })
    letrasSelecionadas.value = []
    tempoPalavra.value = 0
    revisaoTempoPalavra.value++
  },
  { immediate: true },
)
</script>

<template>
  <div class="jogo">
    <Card>
      <div class="tempo-palavra">
        <Palavra :palavra="palavra" />
        <Tempo
          :atraso="3"
          :pausado="pausado"
          :key="revisaoTempoPalavra"
          v-model:tempo="tempoPalavra"
          @encerrado="verificaPalavra"
        />
      </div>
    </Card>
    <Card>
      <template #title>
        <Pilula
          v-if="missaoAtual"
          :categoria="missaoAtual?.categoria"
          @click="pausado = true"
        >
          {{ missaoAtual?.obtido ?? 0 }} / {{ missaoAtual?.quantidade ?? 0 }}
        </Pilula>
        <Pilula v-else categoria="confirmar" />
      </template>
      <TransitionGroup name="letra" tag="div" class="letras">
        <div key="tempo-fase" class="tempo-fase">
          <Tempo :pausado="pausado" v-model:tempo="tempoFase" />
        </div>
        <Letra
          v-for="letra in letrasNaTela"
          :key="letra.id"
          :valor="letra.valor"
          :selecionada="letrasSelecionadas.includes(letra.id)"
          @click="selecionarLetra(letra)"
        />
      </TransitionGroup>
    </Card>
    <JogoObjetivo v-model:pausado="pausado" />
    <JogoResultado :encerrado="tempoFase <= 0" />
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

.tempo-fase,
.tempo-palavra {
  grid-column: span 5;
  display: flex;
  flex-direction: column;
}

.tempo-palavra {
  gap: 1rem;
}

.letra-leave-active {
  pointer-events: none;
  transition:
    transform 0.35s ease,
    opacity 0.35s ease;
}

.letra-leave-to {
  opacity: 0;
  transform: scale(0);
}

@media (prefers-reduced-motion: reduce) {
  .letra-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>
