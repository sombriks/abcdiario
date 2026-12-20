import { ref, watch } from 'vue'
import { useFetch } from './useFetch.js'

/**
 * @typedef {Object} Palavra
 * @property {number} id
 * @property {string} verbete
 * @property {string[]} [formasAlternativas]
 * @property {string} categoria
 * @property {boolean} [incomum]
 * @property {string[]} silabas
 * @property {string} descricao
 * @property {string} exemplo
 * @property {string} [primeiraDescoberta]
 * @property {string} [ultimaDescoberta]
 * @property {number} quantasDescobertas
 */

const chave = 'abcdiario:palavras'
const palavrasSalvas = JSON.parse(localStorage.getItem(chave) ?? '[]') ?? []

/** @type {import('vue').Ref<Palavra[]>} */
const palavras = ref(palavrasSalvas)

const url = ref(`${import.meta.env.BASE_URL}dicionario.json`)
const { resultado } = useFetch(url)

function reconciliarPalavras(locais, recebidas) {
  const progresso = [
    'primeiraDescoberta',
    'ultimaDescoberta',
    'quantasDescobertas',
  ]
  const indices = new Map()
  const reconciliadas = locais.map((palavra, indice) => {
    if (palavra.id != null) indices.set(palavra.id, indice)
    return { ...palavra }
  })

  for (const recebida of recebidas) {
    const indice = indices.get(recebida.id)
    if (indice === undefined) {
      if (recebida.id != null) indices.set(recebida.id, reconciliadas.length)
      reconciliadas.push({ ...recebida })
      continue
    }

    const existente = reconciliadas[indice]
    reconciliadas[indice] = { ...existente, ...recebida }
    for (const atributo of progresso) {
      if (Object.hasOwn(existente, atributo)) {
        reconciliadas[indice][atributo] = existente[atributo]
      }
    }
  }

  return reconciliadas
}

/** @param {String} palavra
 * @return {Palavra} */
function buscaPalavra(palavra) {
  return palavras.value.find(
    (item) =>
      item.verbete.toLowerCase() === palavra?.toLowerCase() ||
      item.formasAlternativas?.some(
        (forma) => forma?.toLowerCase() === palavra?.toLowerCase(),
      ),
  )
}

/**
 * @param {string} palavra
 * @returns {boolean}
 */
function palavraValida(palavra) {
  return buscaPalavra(palavra) != null
}

/** @param {String} palavra */
function descobertaPalavra(palavra) {
  const p = buscaPalavra(palavra)
  if (p) {
    if (!p.quantasDescobertas) p.quantasDescobertas = 0
    p.quantasDescobertas++
    if (!p.primeiraDescoberta)
      p.primeiraDescoberta = new Date().toJSON().split('T')[0]
    p.ultimaDescoberta = new Date().toJSON().split('T')[0]
    localStorage.setItem(chave, JSON.stringify(palavras.value))
  }
}

watch(resultado, () => {
  if (!Array.isArray(resultado.value)) return
  palavras.value = reconciliarPalavras(palavras.value, resultado.value)
  localStorage.setItem(chave, JSON.stringify(palavras.value))
})

export function useDicionario() {
  return { palavras, palavraValida, buscaPalavra, descobertaPalavra }
}
