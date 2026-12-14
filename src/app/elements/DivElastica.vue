<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const espacoFiltro = ref(null)
const alturaFiltro = ref(0)
let observadorFiltro

function observarFiltro(elemento) {
  if (!observadorFiltro) return

  observadorFiltro.disconnect()
  observadorFiltro.observe(elemento)
  alturaFiltro.value = elemento.getBoundingClientRect().height
}

onMounted(async () => {
  observadorFiltro = new ResizeObserver(([entrada]) => {
    alturaFiltro.value = entrada.target.getBoundingClientRect().height
  })

  await nextTick(() => {
    const filtroInicial = espacoFiltro.value?.firstElementChild
    if (filtroInicial) observarFiltro(filtroInicial)
  })
})

onBeforeUnmount(() => observadorFiltro?.disconnect())
</script>

<template>
  <div
    class="espaco espaco-filtro"
    ref="espacoFiltro"
    :style="{ height: `${alturaFiltro}px` }"
  >
    <Transition name="filtro" mode="out-in" @enter="observarFiltro">
      <slot />
    </Transition>
  </div>
</template>

<style scoped>
.espaco {
  min-height: 1rem;
}

.espaco-filtro {
  transition: height 0.4s ease;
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
