<script setup>
import { computed, ref } from 'vue'
import JogoObjetivo from './JogoObjetivo.vue'
import JogoResultado from './JogoResultado.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import { useFase } from '../composables/useFase.js'
import Letra from '../controls/Letra.vue'
import Palavra from '../controls/Palavra.vue'
import Tempo from '../controls/Tempo.vue'

const pausado = ref(true)
const tempoPalavra = ref(0)
const tempoFase = ref(300)
const revisaoTempoPalavra = ref(0)

function reiniciarTempoPalavra() {
  tempoPalavra.value = 3
  revisaoTempoPalavra.value++
}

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

function teste(t) {
  console.log(t)
}
</script>

<template>
  <div class="jogo">
    <Card>
      <div class="tempo-palavra">
        <Palavra />
        <Tempo
          :key="revisaoTempoPalavra"
          v-model:tempo="tempoPalavra"
          :pausado="pausado"
          :atraso="3"
          @encerrado="teste('tempo palavra')"
        />
      </div>
    </Card>
    <Card>
      <template #title>
        <Pilula :categoria="missaoAtual?.categoria" @click="pausado = true">
          {{ missaoAtual?.obtido ?? 0 }} / {{ missaoAtual?.quantidade ?? 0 }}
        </Pilula>
      </template>
      <div class="letras">
        <div class="tempo-fase">
          <Tempo
            v-model:tempo="tempoFase"
            :pausado="pausado"
            @encerrado="teste('tempo fase')"
          />
        </div>
        <Letra
          v-for="l in letras"
          :key="l"
          :valor="l"
          @click="reiniciarTempoPalavra"
        />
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

.tempo-fase,
.tempo-palavra {
  grid-column: span 5;
  display: flex;
  flex-direction: column;
}
</style>
