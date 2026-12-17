import { computed, ref } from 'vue'

const chave = 'abcdiario:tema'
const temasDisponiveis = [
  'creamy',
  'night',
  'garden',
  'candy',
  'lavender',
  'wine',
]
const temaSalvo = localStorage.getItem(chave)
const temaInicial = temasDisponiveis.includes(temaSalvo)
  ? temaSalvo
  : document.documentElement.getAttribute('tema') || 'creamy'

document.documentElement.setAttribute('tema', temaInicial)
const valorAtual = ref(temaInicial)

const atual = computed({
  get: () => valorAtual.value,
  set: (tema) => {
    localStorage.setItem(chave, tema)
    document.documentElement.setAttribute('tema', tema)
    valorAtual.value = tema
  },
})

export function useTema() {
  return { atual }
}
