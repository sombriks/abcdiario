import { ref } from 'vue'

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

/** @type {import('vue').Ref<Palavra[]>} */
const palavras = ref([
  {
    id: 1,
    verbete: 'casa',
    formasAlternativas: ['casas'],
    categoria: 'substantivo',
    silabas: ['ca', 'sa'],
    descricao: 'lugar onde moramos',
    exemplo: 'Eu sou minha própria casa.',
    primeiraDescoberta: '2026-12-14',
    ultimaDescoberta: '2026-12-14',
    quantasDescobertas: 4,
  },
  {
    id: 2,
    verbete: 'fogo',
    formasAlternativas: ['fogos'],
    categoria: 'substantivo',
    silabas: ['fo', 'go'],
    descricao: 'chama, luz que queima',
    exemplo: 'Amor é o fogo que arde sem se ver',
    quantasDescobertas: 0,
  },
  {
    id: 3,
    verbete: 'dizer',
    categoria: 'verbo',
    silabas: ['di', 'zer'],
    descricao: 'falar, afirmar, comunicar algo',
    exemplo: 'Como vovó já dizia',
    primeiraDescoberta: '2026-12-15',
    ultimaDescoberta: '2026-12-15',
    quantasDescobertas: 1,
  },
  {
    id: 4,
    verbete: 'feliz',
    formasAlternativas: ['felizes'],
    categoria: 'adjetivo',
    silabas: ['fe', 'liz'],
    descricao: 'estado de alegria, satisfação',
    exemplo: 'Um dia feliz às vezes é muito raro',
    primeiraDescoberta: '2026-12-15',
    ultimaDescoberta: '2026-12-15',
    quantasDescobertas: 2,
  },
  {
    id: 5,
    incomum: true,
    verbete: 'milagreiro',
    formasAlternativas: ['milagreiros'],
    categoria: 'substantivo',
    silabas: ['mi', 'la', 'grei', 'ro'],
    descricao: 'aquele cujo trabalho é fazer milagres',
    exemplo:
      'O milagreiro esculpe santos para evitar que o rancor suas ervas espalhe',
    primeiraDescoberta: '2026-12-15',
    ultimaDescoberta: '2026-12-15',
    quantasDescobertas: 1,
  },
])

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
