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
])

export function useDicionario() {
  return { palavras }
}
