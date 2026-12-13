<script setup></script>
<template>
  <button type="button">
    <slot />
  </button>
</template>

<style scoped>
button {
  padding: 2rem;
  border: 2px solid var(--fg);
  border-radius: 0.5rem;
  background-color: var(--bg-card);
  box-shadow: var(--shadow-card);
  color: var(--fg);
  cursor: pointer;
}

button:focus-visible {
  outline: 3px solid #3f4638;
  outline-offset: 3px;
}
</style>
