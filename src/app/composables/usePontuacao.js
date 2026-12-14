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
    total: total.value,
    incomum: incomum.value,
    substantivo: saldos.substantivo,
    verbo: saldos.verbo,
    adjetivo: saldos.adjetivo,
    adverbio: saldos.adverbio,
  }
})

export function usePontuacao() {
  return {
    saldos,
    incomum,
    total,
    placar,
  }
}
