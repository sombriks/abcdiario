import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

export function useDivElastica(espacoFiltro) {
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

  return { alturaFiltro, observarFiltro }
}
