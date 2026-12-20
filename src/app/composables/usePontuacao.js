import { computed, reactive, ref, watch } from 'vue'

const chave = 'abcdiario:saldos'
const saldosPadrao = {
  substantivo: 0,
  verbo: 0,
  adjetivo: 0,
  adverbio: 0,
  conjuncao: 0,
  pronome: 0,
  preposicao: 0,
}
const saldosSalvos = JSON.parse(localStorage.getItem(chave) ?? 'null')

const saldos = reactive({
  ...saldosPadrao,
  ...(saldosSalvos && typeof saldosSalvos === 'object' ? saldosSalvos : {}),
})

watch(
  saldos,
  () => {
    localStorage.setItem(chave, JSON.stringify(saldos))
  },
  { deep: true },
)

const incomum = ref(0)

const total = computed(() => {
  return Object.values(saldos).reduce(
    (acc, saldo) => acc + saldo,
    incomum.value,
  )
})

const placar = computed(() => {
  return {
    palavra: total.value,
    substantivo: saldos.substantivo,
    verbo: saldos.verbo,
    adjetivo: saldos.adjetivo,
    adverbio: saldos.adverbio,
    conjuncao: saldos.conjuncao,
    pronome: saldos.pronome,
    preposicao: saldos.preposicao,
    incomum: incomum.value,
  }
})

/** @typedef {import('./useFase.js').Custo} Custo */
/** @param {Custo[]} custos */
function debitar(custos) {
  custos.forEach((custo) => {
    if (!custo.categoria) return
    if (!saldos[custo.categoria]) saldos[custo.categoria] = 0
    saldos[custo.categoria] -= custo.quantidade
  })
}

/** @param {String} categoria */
function creditar(categoria) {
  if (saldos[categoria] !== null && saldos[categoria] !== undefined)
    saldos[categoria]++
}

export function usePontuacao() {
  return {
    total,
    placar,
    debitar,
    creditar,
  }
}
