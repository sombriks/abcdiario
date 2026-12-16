<script setup>
import { defineModel } from 'vue'
import FundoDialogo from '../elements/FundoDialogo.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Botao from '../elements/Botao.vue'
import Icone from '../elements/Icone.vue'
import { usePontuacao } from '../composables/usePontuacao.js'

/** @typedef {import('../composables/useFase.js').Fase} Fase */
/** @type {import('vue').Ref<Fase | null | undefined>} */
const faseBloqueada = defineModel({ type: Object })

const { debitar } = usePontuacao()

function comprar() {
  debitar(faseBloqueada.value.custos)
  faseBloqueada.value.liberada = true
  faseBloqueada.value = null
}
</script>

<template>
  <FundoDialogo :visivel="!!faseBloqueada">
    <Card>
      <template #title>
        <Pilula categoria="desbloqueio" />
      </template>
      <div class="corpo">
        <Pilula
          v-for="custo in faseBloqueada.custos"
          :key="custo.categoria"
          :categoria="custo.categoria"
          >{{ custo.quantidade }}</Pilula
        >
      </div>
      <hr />
      <div class="acao">
        <Botao @click="faseBloqueada = null" categoria="cancelar">
          <Icone categoria="cancelar" />
        </Botao>
        <Botao @click="comprar" categoria="confirmar">
          <Icone categoria="confirmar" />
        </Botao>
      </div>
    </Card>
  </FundoDialogo>
</template>

<style scoped>
.corpo,
.acao {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
}

.corpo {
  flex-direction: column;
}
</style>
