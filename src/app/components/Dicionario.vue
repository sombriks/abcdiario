<script setup>
import { reactive, ref } from 'vue'
import DivElastica from '../elements/DivElastica.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Letra from '../controls/Letra.vue'
import DicionarioVerbete from './DicionarioVerbete.vue'
import { usePontuacao } from '../composables/usePontuacao.js'
import { useDicionario } from '../composables/useDicionario.js'
import Icone from '../elements/Icone.vue'

const letras = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'X',
  'Z',
]

const modo = ref('busca') // categoria, alfabeto

const filtro = reactive({
  categoria: null,
  letra: null,
})

const { placar } = usePontuacao()
const { palavras } = useDicionario()

function selecionarCategoria(valor) {
  filtro.categoria = valor !== filtro.categoria ? valor : null
  modo.value = 'busca'
}

function selecionarLetra(valor) {
  filtro.letra = valor !== filtro.letra ? valor : null
  modo.value = 'busca'
}
</script>

<template>
  <div class="corpo">
    <DivElastica>
      <div v-if="modo === 'busca'" class="busca">
        <Pilula categoria="busca" @click="modo = 'categoria'">
          <Icone v-if="filtro.categoria" :categoria="filtro.categoria" />
          <span>|</span>
          <span v-if="filtro.letra">{{ filtro.letra }}</span>
        </Pilula>
      </div>
      <Card v-else-if="modo === 'categoria'">
        <template #title>
          <Pilula @click="modo = 'alfabeto'"> A - Z </Pilula>
        </template>
        <div class="categorias">
          <Pilula
            v-for="(valor, categoria) in placar"
            :key="categoria"
            :categoria="categoria"
            @click="selecionarCategoria(categoria)"
          >
            x {{ valor }}
          </Pilula>
        </div>
      </Card>
      <Card v-else>
        <template #title>
          <Pilula @click="modo = 'categoria'">
            &#x25A3; - &#x26A1;&#xFE0E;
          </Pilula>
        </template>
        <div class="letras">
          <Letra
            @click="selecionarLetra(letra)"
            v-for="letra in letras"
            :valor="letra"
            :key="letra"
          />
        </div>
      </Card>
    </DivElastica>
    <div>
      <Card>
        <template #title>
          <Pilula categoria="dicionario">0 / {{ palavras.length }}</Pilula>
        </template>
        <div class="palavras">
          <Pilula
            :categoria="!!p.primeiraDescoberta ? p.categoria : 'desconhecida'"
            v-for="p in palavras"
            :key="p.id"
          >
            <span v-if="!!p.primeiraDescoberta" class="verbete">
              {{ p.verbete }}
            </span>
            <Icone v-else categoria="desbloqueio" />
            <template #detalhe>
              <Pilula>
                {{ p.quantasDescobertas }}
              </Pilula>
            </template>
          </Pilula>
        </div>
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

.palavras {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.verbete {
  font-weight: bold;
  font-size: 1.3rem;
}
</style>
