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
const palavrasSalvas = JSON.parse(localStorage.getItem(chave) ?? '[]') || []

/** @type {import('vue').Ref<Palavra[]>} */
const palavras = ref(palavrasSalvas)

const url = ref(`${import.meta.env.BASE_URL}palavras.json`)
const { resultado } = useFetch(url)

watch(resultado, () => {
  // fazer reconciliação, valores já salvos tem informações adicionais que
  // não devem ser perdidas
  palavras.value = resultado.value
})

/**
 * @param {string} palavra
 * @returns {boolean}
 */
function palavraValida(palavra) {
  return palavras.value.some(
    (item) =>
      item.verbete === palavra || item.formasAlternativas?.includes(palavra),
  )
}

export function useDicionario() {
  return { palavras, palavraValida }
}
