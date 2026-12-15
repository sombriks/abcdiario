import { ref } from 'vue'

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

const stages = ref([
  {
    id: 1,
    liberada: true,
    missoes: [{ categoria: 'palavra', quantidade: 6, completa: false }],
    custos: [{ categoria: 'substantivo', quantidade: 1 }],
  },
  {
    id: 2,
    liberada: true,
    missoes: [
      { categoria: 'adverbio', quantidade: 6, completa: false },
      { categoria: 'adjetivo', quantidade: 2, completa: false },
    ],
    custos: [{ categoria: 'substantivo', quantidade: 1 }],
  },
  {
    id: 3,
    liberada: true,
    missoes: [
      { categoria: 'substantivo', quantidade: 6, completa: false },
      { categoria: 'adjetivo', quantidade: 2, completa: false },
      { categoria: 'adverbio', quantidade: 6, completa: false },
    ],
    custos: [{ categoria: 'substantivo', quantidade: 1 }],
  },
  {
    id: 4,
    liberada: true,
    missoes: [
      { categoria: 'substantivo', quantidade: 6, completa: false },
      { categoria: 'adjetivo', quantidade: 2, completa: false },
    ],
    custos: [{ categoria: 'substantivo', quantidade: 1 }],
  },
  {
    id: 5,
    liberada: true,
    missoes: [{ categoria: 'verbo', quantidade: 6, completa: false }],
    custos: [{ categoria: 'substantivo', quantidade: 1 }],
  },
  {
    id: 6,
    liberada: true,
    missoes: [
      { categoria: 'verbo', quantidade: 6, completa: false },
      { categoria: 'adverbio', quantidade: 6, completa: false },
    ],
    custos: [{ categoria: 'substantivo', quantidade: 1 }],
  },
  {
    id: 7,
    liberada: true,
    missoes: [
      { categoria: 'palavra', quantidade: 6, completa: false },
      { categoria: 'adverbio', quantidade: 6, completa: false },
    ],
    custos: [{ categoria: 'substantivo', quantidade: 1 }],
  },
  {
    id: 8,
    liberada: false,
    missoes: [
      { categoria: 'substantivo', quantidade: 6, completa: false },
      { categoria: 'adverbio', quantidade: 6, completa: false },
    ],
    custos: [{ categoria: 'substantivo', quantidade: 1 }],
  },
])

const current = ref(null)

export function useActiveStage() {
  return { stages, current }
}
