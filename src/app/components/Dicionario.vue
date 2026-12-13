<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import DetalheDaPalavra from './DetalheDaPalavra.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Letra from '../controls/Letra.vue'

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
            <Pilula @click="modoFiltro = 'alfabeto'" categoria="nenhuma">
              A - Z
            </Pilula>
          </template>
          <div class="categorias">
            <Pilula categoria="palavra">x 0</Pilula>
            <Pilula categoria="substantivo">x 0</Pilula>
            <Pilula categoria="verbo">x 0</Pilula>
            <Pilula categoria="adjetivo">x 0</Pilula>
            <Pilula categoria="adverbio">x 0</Pilula>
            <Pilula categoria="incomum">x 0</Pilula>
          </div>
        </Card>
        <Card v-else>
          <template #title>
            <Pilula @click="modoFiltro = 'categoria'" categoria="nenhuma">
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
    <DetalheDaPalavra />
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
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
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
