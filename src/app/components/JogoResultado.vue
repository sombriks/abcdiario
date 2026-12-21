<script setup>
import { computed, watch } from 'vue'
import FundoDialogo from '../elements/FundoDialogo.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Icone from '../elements/Icone.vue'
import Botao from '../elements/Botao.vue'
import { useFase } from '../composables/useFase.js'
import { useComponente } from '../composables/useComponente.js'
import { useSom } from '../composables/useSom.js'

const props = defineProps({ encerrado: Boolean })

const { faseAtual, liberar } = useFase()
const { composicaoAtual } = useComponente()
const { tocar } = useSom()

const sucessoFase = computed(() => {
  const missoes = faseAtual.value?.missoes
  if (!missoes?.length) return false
  const concluidas = missoes.filter((m) => m.completa).length
  return concluidas > missoes.length / 2
})

function volta() {
  liberar()
  composicaoAtual.value = 'FaseSelecao'
}

watch(
  () => props.encerrado,
  (encerrado) => {
    if (encerrado) void tocar('fim-de-fase')
  },
)
</script>
<template>
  <FundoDialogo :visivel="props.encerrado">
    <Card>
      <div class="conteudo">
        <Pilula
          v-for="(missao, i) in faseAtual?.missoes"
          :categoria="missao.categoria"
          :key="i"
        >
          <span> x {{ missao.obtido || 0 }} </span>
          <template #detalhe>
            <Icone :categoria="missao.completa ? 'confirmar' : 'cancelar'" />
          </template>
        </Pilula>
      </div>
      <hr />
      <div class="conteudo">
        <Botao @click="volta" categoria="avancar">
          <Icone categoria="avancar" />
        </Botao>
      </div>
    </Card>
  </FundoDialogo>
</template>

<style scoped>
.conteudo {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>
