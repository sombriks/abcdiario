<script setup>
import { defineModel } from 'vue'
import FundoDialogo from '../elements/FundoDialogo.vue'
import Card from '../elements/Card.vue'
import Pilula from '../elements/Pilula.vue'
import Botao from '../elements/Botao.vue'
import Icone from '../elements/Icone.vue'

/** @typedef {import('../composables/useDicionario.js').Palavra} Palavra */
/** @type {import('vue').Ref<Palavra | null | undefined>} */
const palavra = defineModel({ type: Object })
</script>
<template>
  <FundoDialogo :visivel="!!palavra">
    <Card>
      <template #title>
        <Pilula :categoria="palavra?.incomum ? 'incomum' : palavra?.categoria">
          x {{ palavra?.quantasDescobertas }}
        </Pilula>
      </template>
      <div class="definicao">
        <h1>{{ palavra?.verbete }}</h1>
        <p>
          <i>{{ palavra?.silabas?.join(' - ') }}</i>
        </p>
        <p>{{ palavra.descricao }}</p>
        <p>
          <i>{{ palavra.exemplo }}</i>
        </p>
        <Botao categoria="confirmar" @click="palavra = null">
          <Icone categoria="confirmar" />
        </Botao>
      </div>
    </Card>
  </FundoDialogo>
</template>
<style scoped>
.definicao {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  max-width: calc(var(--largura) - 5vw);
}
</style>
