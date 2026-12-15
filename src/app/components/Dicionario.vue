<script setup>
import { computed, reactive, ref } from 'vue'
import DivElastica from '../elements/DivElastica.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Letra from '../controls/Letra.vue'
import DicionarioVerbete from './DicionarioVerbete.vue'
import { usePontuacao } from '../composables/usePontuacao.js'
import { useDicionario } from '../composables/useDicionario.js'

const { placar } = usePontuacao()
const { palavras } = useDicionario()

const modo = ref('busca') // categoria, alfabeto

const filtro = reactive({
  categoria: null,
  letra: null,
})

const filtroCategoria = computed({
  get: () => filtro.categoria,
  set: (v) => {
    filtro.categoria = v !== filtro.categoria ? v : null
    modo.value = 'busca'
  },
})

const filtroLetra = computed({
  get: () => filtro.letra,
  set: (v) => {
    filtro.letra = v !== filtro.letra ? v : null
    modo.value = 'busca'
  },
})
</script>

<template>
  <div class="corpo">
    <DivElastica>
      <div class="busca" v-if="modo === 'busca'" @click="modo = 'categoria'">
        <Pilula categoria="busca" />
      </div>
      <Card v-else-if="modo === 'categoria'">
        <template #title>
          <Pilula @click="modo = 'alfabeto'"> A - Z </Pilula>
        </template>
        <div class="categorias">
          <Pilula categoria="palavra" @click="filtroCategoria = null">
            x {{ placar.total }}</Pilula
          >
          <Pilula
            categoria="substantivo"
            @click="filtroCategoria = 'substantivo'"
          >
            x {{ placar.substantivo }}
          </Pilula>
          <Pilula categoria="verbo" @click="filtroCategoria = 'verbo'">
            x {{ placar.verbo }}
          </Pilula>
          <Pilula categoria="adjetivo" @click="filtroCategoria = 'adjetivo'">
            x {{ placar.adjetivo }}
          </Pilula>
          <Pilula categoria="adverbio" @click="filtroCategoria = 'adverbio'">
            x {{ placar.adverbio }}
          </Pilula>
          <Pilula categoria="incomum" @click="filtroCategoria = 'incomum'">
            x {{ placar.incomum }}
          </Pilula>
        </div>
      </Card>
      <Card v-else>
        <template #title>
          <Pilula @click="modo = 'busca'"> &#x25A3; - &#x26A1;&#xFE0E; </Pilula>
        </template>
        <div class="letras">
          <Letra valor="A" />
          <Letra valor="B" />
          <Letra valor="C" />
          <Letra valor="D" />
          <Letra valor="E" />
          <Letra valor="F" />
          <Letra valor="G" />
          <Letra valor="H" />
          <Letra valor="I" />
          <Letra valor="J" />
          <Letra valor="L" />
          <Letra valor="M" />
          <Letra valor="N" />
          <Letra valor="O" />
          <Letra valor="P" />
          <Letra valor="Q" />
          <Letra valor="R" />
          <Letra valor="S" />
          <Letra valor="T" />
          <Letra valor="U" />
          <Letra valor="V" />
          <Letra valor="X" />
          <Letra valor="Z" />
        </div>
      </Card>
    </DivElastica>
    <div>
      <Card>
        <template #title>
          <Pilula categoria="dicionario">0 / 0</Pilula>
        </template>
        {{ filtro }}
      </Card>
    </div>
    <DicionarioVerbete />
  </div>
</template>

<style scoped>
.corpo {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: auto auto auto;
  gap: 3rem;
}

.busca {
  display: flex;
  justify-content: center;
  gap: 2rem;
  transform: scale(1.5);
}

.categorias {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.letras {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.5rem;
}
</style>
