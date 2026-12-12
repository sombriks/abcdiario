import { computed, ref } from 'vue'

const valorAtual = ref(document.documentElement.getAttribute('tema'))

const atual = computed({
  get: () => valorAtual.value,
  set: (tema) => {
    document.querySelector(':root').setAttribute('tema', tema)
    valorAtual.value = tema
  },
})

export function useActiveTheme() {
  return { atual }
}
