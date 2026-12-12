<script setup>
import { computed, defineProps } from 'vue'
import Card from '../elements/Card.vue'
import { useActiveTheme } from '../composables/useActiveTheme.js'

const { atual } = useActiveTheme()

const props = defineProps({ tema: String })
const selecionado = computed(() => props.tema === atual.value)
</script>
<template>
  <Card @click="atual = props.tema">
    <template #title>{{ selecionado }}</template>
  </Card>
</template>
