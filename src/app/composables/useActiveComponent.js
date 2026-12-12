import { ref } from 'vue'

const composicaoAtual = ref('Abertura')

export function useActiveComponent() {
  return { composicaoAtual }
}
