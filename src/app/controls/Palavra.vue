<script setup>
defineProps({
  palavra: { type: String, default: '' },
})
</script>

<template>
  <div>
    <h1>{{ palavra || 'Palavra' }}</h1>
  </div>
</template>

<style scoped></style>
