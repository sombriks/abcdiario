import { computed } from 'vue'

//** @param {string} cat */
function corCategoria(cat) {
  switch (cat) {
    case 'palavra':
      return '--any-word'
    case 'substantivo':
      return '--substantive'
    case 'verbo':
      return '--verb'
    case 'adjetivo':
      return '--adjective'
    case 'adverbio':
      return '--adverb'
    case 'incomum':
      return '--rare'
    case 'conjuncao':
      return '--conjunction'
    case 'pronome':
      return '--pronoun'
    case 'preposicao':
      return '--preposition'
    case 'iniciar':
      return '--game-start'
    case 'repetir':
      return '--try-again'
    case 'avancar':
      return '--next-step'
    case 'voltar':
      return '--previous-step'
    case 'confirmar':
      return '--ok'
    case 'cancelar':
      return '--cancel'
    case 'desconhecida':
      return '--unknown'
    default:
      return '--bg-card'
  }
}

/** @param {import('vue').Ref<string|null|undefined>} [categoria] */
export function useCategoria(categoria) {
  const cor = computed(() => corCategoria(categoria?.value))

  return { corCategoria, cor }
}
