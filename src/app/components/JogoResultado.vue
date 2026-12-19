<script setup>
const props = defineProps({ encerrado: Boolean })
</script>
<template>
  <h1 v-if="props.encerrado">ResultadoDaFase</h1>
</template>
