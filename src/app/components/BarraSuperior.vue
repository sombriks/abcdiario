<script setup>
import Voltar from '../controls/Voltar.vue'
import Som from '../controls/Som.vue'
import Dicionario from '../controls/Dicionario.vue'
import Configuracao from '../controls/Configuracao.vue'
</script>
<template>
  <div class="barra">
    <Voltar />
    <Som />
    <Dicionario />
    <Configuracao />
  </div>
</template>
<style scoped>
.barra {
  display: flex;
  gap: 1rem;
  justify-content: space-evenly;
  margin-bottom: 2rem;
}
</style>
