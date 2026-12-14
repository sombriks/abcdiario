import { ref } from 'vue'

const stages = ref([
  {
    id: 1,
    liberada: true,
    missoes: [{ categoria: 'palavra', quantidade: 6 }],
  },
  {
    id: 2,
    liberada: true,
    missoes: [
      { categoria: 'adverbio', quantidade: 6 },
      { categoria: 'adjetivo', quantidade: 2 },
    ],
  },
  {
    id: 3,
    liberada: true,
    missoes: [
      { categoria: 'substantivo', quantidade: 6 },
      { categoria: 'adjetivo', quantidade: 2 },
      { categoria: 'adverbio', quantidade: 6 },
    ],
  },
  {
    id: 4,
    liberada: true,
    missoes: [
      { categoria: 'substantivo', quantidade: 6 },
      { categoria: 'adjetivo', quantidade: 2 },
    ],
  },
  {
    id: 5,
    liberada: true,
    missoes: [{ categoria: 'verbo', quantidade: 6 }],
  },
  {
    id: 6,
    liberada: true,
    missoes: [
      { categoria: 'verbo', quantidade: 6 },
      { categoria: 'adverbio', quantidade: 6 },
    ],
  },
  {
    id: 7,
    liberada: true,
    missoes: [
      { categoria: 'palavra', quantidade: 6 },
      { categoria: 'adverbio', quantidade: 6 },
    ],
  },
])

const current = ref(null)

export function useActiveStage() {
  return { stages, current }
}
