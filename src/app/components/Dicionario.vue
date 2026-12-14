<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import DicionarioVerbete from './DicionarioVerbete.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Letra from '../controls/Letra.vue'
import { usePontuacao } from '../composables/usePontuacao.js'
import { useDicionario } from '../composables/useDicionario.js'

const { placar } = usePontuacao()
const { palavras } = useDicionario()

const modoFiltro = ref('categoria') // alfabeto
const espacoFiltro = ref(null)
const alturaFiltro = ref(0)
let observadorFiltro

function observarFiltro(elemento) {
  if (!observadorFiltro) return

  observadorFiltro.disconnect()
  observadorFiltro.observe(elemento)
  alturaFiltro.value = elemento.getBoundingClientRect().height
}

onMounted(() => {
  observadorFiltro = new ResizeObserver(([entrada]) => {
    alturaFiltro.value = entrada.target.getBoundingClientRect().height
  })

  nextTick(() => {
    const filtroInicial = espacoFiltro.value?.firstElementChild
    if (filtroInicial) observarFiltro(filtroInicial)
  })
})

onBeforeUnmount(() => observadorFiltro?.disconnect())
</script>

<template>
  <div class="corpo">
    <div
      ref="espacoFiltro"
      class="espaco espaco-filtro"
      :style="{ height: `${alturaFiltro}px` }"
    >
      <Transition name="filtro" mode="out-in" @enter="observarFiltro">
        <Card v-if="modoFiltro === 'categoria'">
          <template #title>
            <Pilula @click="modoFiltro = 'alfabeto'"> A - Z </Pilula>
          </template>
          <div class="categorias">
            <Pilula categoria="palavra">x {{ placar.total }}</Pilula>
            <Pilula categoria="substantivo">x {{ placar.substantivo }}</Pilula>
            <Pilula categoria="verbo">x {{ placar.verbo }}</Pilula>
            <Pilula categoria="adjetivo">x {{ placar.adjetivo }}</Pilula>
            <Pilula categoria="adverbio">x {{ placar.adverbio }}</Pilula>
            <Pilula categoria="incomum">x {{ placar.incomum }}</Pilula>
          </div>
        </Card>
        <Card v-else>
          <template #title>
            <Pilula @click="modoFiltro = 'categoria'">
              &#x25A3; - &#x26A1;&#xFE0E;
            </Pilula>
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
      </Transition>
    </div>
    <div class="espaco">
      <Card>
        <template #title>
          <Pilula categoria="dicionario">0 / 0</Pilula>
        </template>
      </Card>
    </div>
    <DicionarioVerbete />
  </div>
</template>

<style scoped>
.corpo {
  display: grid;
  grid-template-rows: auto auto auto;
  gap: 2rem;
}

.espaco {
  min-height: 6rem;
}

.espaco-filtro {
  transition: height 0.4s ease;
}

.categorias {
  /*display: grid;*/
  /*grid-template-columns: 1fr 1fr 1fr;*/
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.letras {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.5rem;
}

.filtro-enter-active,
.filtro-leave-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.filtro-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.filtro-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

@media (prefers-reduced-motion: reduce) {
  .filtro-enter-active,
  .filtro-leave-active {
    transition-duration: 0.01ms;
  }

  .espaco-filtro {
    transition-duration: 0.01ms;
  }
}
</style>
