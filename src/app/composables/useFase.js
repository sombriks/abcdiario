import { computed, ref, watch } from 'vue'
import { useFetch } from './useFetch.js'

/**
 * @typedef {Object} Missao
 * @property {string} categoria
 * @property {number} quantidade
 * @property {number} [obtido]
 * @property {boolean} [completa]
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
 * @property {string[]} letra
 */

const chave = 'abcdiario:fases'
const fasesSalvas = JSON.parse(localStorage.getItem(chave) ?? '[]') ?? []

/** @type {import('vue').Ref<Fase[]|null|undefined>} */
const fases = ref(fasesSalvas)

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

function carregaDia(ano, mes, dia) {
  const url = ref(`${import.meta.env.BASE_URL}fases/${ano}/${mes}/${dia}.json`)
  return useFetch(url)
}

const [ano, mes, dia] = new Date().toJSON().split('T')[0].split('-')

const hoje = carregaDia(ano, mes, dia)

watch(hoje.resultado, () => {
  const recebida = resultado.value
  if (
    !recebida ||
    typeof recebida !== 'object' ||
    Array.isArray(recebida) ||
    recebida.id == null
  ) {
    return
  }

  fases.value = reconciliarFases(fases.value, recebida)
  // a primeira fase é de graça
  if (fases.value.length === 1) fases.value[0].liberada = true
  localStorage.setItem(chave, JSON.stringify(fases.value))
})

const diarioFases = computed(() => {
  if (!Array.isArray(fases.value)) return []

  const ordenadas = [...fases.value]
    .filter((fase) => fase?.id != null)
    .sort((a, b) => b.id - a.id)

  const grupos = new Map()
  for (const fase of ordenadas) {
    const idStr = String(fase.id)
    const grupo = `${idStr.slice(0, 4)}/${idStr.slice(4, 6)}`
    if (!grupos.has(grupo)) grupos.set(grupo, [])
    grupos.get(grupo).push(fase)
  }

  return Array.from(grupos, ([anoMes, fases]) => ({ grupo: anoMes, fases }))
})

/** @type {import('vue').Ref<Fase|null|undefined>}  */
const faseAtual = ref(null)

export function useFase() {
  return { diarioFases, fases, faseAtual }
}
