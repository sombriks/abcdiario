<script setup>
import { computed, ref, watch } from 'vue'
import JogoObjetivo from './JogoObjetivo.vue'
import JogoResultado from './JogoResultado.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Letra from '../controls/Letra.vue'
import Palavra from '../controls/Palavra.vue'
import Tempo from '../controls/Tempo.vue'
import { useFase } from '../composables/useFase.js'
import { useDicionario } from '../composables/useDicionario.js'

const pausado = ref(true)
const tempoFase = ref(300)
const tempoPalavra = ref(0)
const revisaoTempoPalavra = ref(0)
const letras = ref([])
const letrasSelecionadas = ref([])

const { faseAtual } = useFase()
const { palavraValida } = useDicionario()

const palavra = computed(() => {
  const letrasPorId = new Map(letras.value.map(({ id, valor }) => [id, valor]))
  return letrasSelecionadas.value
    .map((id) => letrasPorId.get(id) ?? '')
    .join('')
})

const missaoAtual = computed(() => {
  return faseAtual.value?.missoes.find((m) => !m.completa)
})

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

function selecionarLetra(letra) {
  if (pausado.value || letrasSelecionadas.value.includes(letra.id)) {
    return
  }

  letrasSelecionadas.value.push(letra.id)
  tempoPalavra.value = 3
  revisaoTempoPalavra.value++
}

function verPalavra() {
  if (
    palavra.value.length >= 3 &&
    palavraValida(palavra.value.toLocaleLowerCase('pt-BR'))
  ) {
    const idsRemovidos = new Set(letrasSelecionadas.value)
    letras.value = letras.value.filter(({ id }) => !idsRemovidos.has(id))
  }

  letrasSelecionadas.value = []
}

function fimFase(t) {
  console.log(t)
}
</script>

<template>
  <div class="jogo">
    <Card>
      <div class="tempo-palavra">
        <Palavra :palavra="palavra" v-model:valida="palavraValida" />
        <Tempo
          :atraso="3"
          :pausado="pausado"
          :key="revisaoTempoPalavra"
          v-model:tempo="tempoPalavra"
          @encerrado="verPalavra"
        />
      </div>
    </Card>
    <Card>
      <template #title>
        <Pilula :categoria="missaoAtual?.categoria" @click="pausado = true">
          {{ missaoAtual?.obtido ?? 0 }} / {{ missaoAtual?.quantidade ?? 0 }}
        </Pilula>
      </template>
      <TransitionGroup name="letra" tag="div" class="letras">
        <div key="tempo-fase" class="tempo-fase">
          <Tempo
            :pausado="pausado"
            v-model:tempo="tempoFase"
            @encerrado="fimFase('tempo fase')"
          />
        </div>
        <Letra
          v-for="letra in letras"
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
