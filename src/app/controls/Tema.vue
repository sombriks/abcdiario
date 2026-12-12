<script setup>
import { computed, defineProps } from 'vue'
import Card from '../elements/Card.vue'
import { useActiveTheme } from '../composables/useActiveTheme.js'

const { atual } = useActiveTheme()

const props = defineProps({ tema: String })
const selecionado = computed(() => props.tema === atual.value)
</script>
<template>
  <Card :tema="props.tema" @click="atual = props.tema">
    <!-- componentes para exemplificar o tema -->
  </Card>
</template>
