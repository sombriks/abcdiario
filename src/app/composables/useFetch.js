import { ref, watch } from 'vue'

export function useFetch(req) {
  const carregando = ref(false)
  const erro = ref(null)
  const resultado = ref(null)

  const doRequest = async (req, _, onCleanup) => {
    erro.value = null
    resultado.value = null
    carregando.value = false

    if (!req) return

    const controller = new AbortController()
    let ativo = true

    onCleanup(() => {
      ativo = false
      controller.abort()
    })

    carregando.value = true
    try {
      const resposta = await fetch(req, { signal: controller.signal })
      if (!resposta.ok) {
        erro.value = new Error(`HTTP ${resposta.status}`)
      } else {
        const dados = await resposta.json()
        if (ativo) resultado.value = dados
      }
    } catch (e) {
      if (ativo) erro.value = e
      console.error(e)
    } finally {
      if (ativo) carregando.value = false
    }
  }

  watch(req, doRequest, { immediate: true, flush: 'sync' })

  return { carregando, erro, resultado }
}
