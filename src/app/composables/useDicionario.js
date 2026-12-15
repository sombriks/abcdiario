import { ref } from 'vue'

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
])

export function useDicionario() {
  return { palavras }
}
