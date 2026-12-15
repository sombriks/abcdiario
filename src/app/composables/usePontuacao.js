import { computed, reactive, ref } from 'vue'

const saldos = reactive({
  substantivo: 10,
  verbo: 6,
  adjetivo: 16,
  adverbio: 4,
})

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
    incomum: incomum.value,
  }
})

/** @typedef {import('./useFase.js').Custo} Custo */
/** @param {Custo[]} custos */
function debitar(custos) {
  custos.forEach((custo) => {
    saldos[custo.categoria] -= custo.quantidade
  })
}

export function usePontuacao() {
  return {
    saldos,
    incomum,
    total,
    placar,
    debitar,
  }
}
