import { ref } from 'vue'

/**
 * @typedef {Object} Palavra
 * @property {number} id
 * @property {string} verbete
 * @property {string} categoria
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
    categoria: 'adjetivo',
    silabas: ['fe', 'liz'],
    descricao: 'estado de alegria, satisfação',
    exemplo: 'Um dia feliz às vezes é muito raro',
    primeiraDescoberta: '2026-12-15',
    ultimaDescoberta: '2026-12-15',
    quantasDescobertas: 2,
  },
])

export function useDicionario() {
  return { palavras }
}
