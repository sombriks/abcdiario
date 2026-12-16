import { ref, watch } from 'vue'
import { useFetch } from './useFetch.js'

/**
 * @typedef {Object} Missao
 * @property {string} categoria
 * @property {number} quantidade
 * @property {boolean} completa
 */

/**
 * @typedef {Object} Custo
 * @property {string} categoria
 * @property {number} quantidade
 */

/**
 * @typedef {Object} Fase
 * @property {number} id
 * @property {boolean} liberada
 * @property {Missao[]} missoes
 * @property {Custo[]} custos
 */

const chave = 'abcdiario:fases'
const fasesSalvas = JSON.parse(localStorage.getItem(chave) ?? '[]') ?? []

/** @type {import('vue').Ref<Fase[]|null|undefined>} */
const stages = ref(fasesSalvas)

const [ano, mes, dia] = new Date().toJSON().split('T')[0].split('-')
const url = ref(`${import.meta.env.BASE_URL}fases/${ano}/${mes}/${dia}.json`)
const { resultado } = useFetch(url)

function reconciliarMissoes(locais, recebidas) {
  const reconciliadas = Array.isArray(locais) ? [...locais] : []
  const indices = new Map()

  reconciliadas.forEach((missao, indice) => {
    if (missao?.categoria != null) indices.set(missao.categoria, indice)
  })

  for (const recebida of recebidas) {
    if (!recebida || typeof recebida !== 'object' || Array.isArray(recebida)) {
      continue
    }

    const indice = indices.get(recebida.categoria)
    if (indice === undefined) {
      if (recebida.categoria != null) {
        indices.set(recebida.categoria, reconciliadas.length)
      }
      reconciliadas.push({ ...recebida })
      continue
    }

    const existente = reconciliadas[indice]
    const completaLocal = Object.hasOwn(existente, 'completa')
    const completa = existente.completa
    Object.assign(existente, recebida)
    if (completaLocal) existente.completa = completa
  }

  return reconciliadas
}

function reconciliarFase(existente, recebida) {
  const liberadaLocal = Object.hasOwn(existente, 'liberada')
  const liberada = existente.liberada
  const {
    missoes: missoesRecebidas,
    custos: custosRecebidos,
    ...atributosRecebidos
  } = recebida

  Object.assign(existente, atributosRecebidos)
  if (liberadaLocal) existente.liberada = liberada
  if (Array.isArray(missoesRecebidas)) {
    existente.missoes = reconciliarMissoes(existente.missoes, missoesRecebidas)
  }
  if (Array.isArray(custosRecebidos)) existente.custos = custosRecebidos

  return existente
}

function reconciliarFases(locais, recebida) {
  const reconciliadas = Array.isArray(locais) ? [...locais] : []
  const indice = reconciliadas.findIndex(
    (fase) => fase && typeof fase === 'object' && fase.id === recebida.id,
  )

  if (indice === -1) {
    reconciliadas.push({ ...recebida })
  } else {
    reconciliadas[indice] = reconciliarFase(reconciliadas[indice], recebida)
  }

  return reconciliadas
}

watch(resultado, () => {
  const recebida = resultado.value
  if (
    !recebida ||
    typeof recebida !== 'object' ||
    Array.isArray(recebida) ||
    recebida.id == null
  ) {
    return
  }

  stages.value = reconciliarFases(stages.value, recebida)
  localStorage.setItem(chave, JSON.stringify(stages.value))
})

const current = ref(null)

export function useFase() {
  return { stages, current }
}
