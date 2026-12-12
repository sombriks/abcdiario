<template>
  <button type="button">
    <slot />
  </button>
</template>

<style scoped>
button {
  padding: 0.5rem 1rem;
  border: 2px solid #3f4638;
  border-radius: 0.5rem;
  background-color: #fff;
  box-shadow: 0.3rem 0.3rem 0.3rem rgb(0 0 0 / 35%);
  color: inherit;
  font: inherit;
  cursor: pointer;
}

button:focus-visible {
  outline: 3px solid #3f4638;
  outline-offset: 3px;
}
</style>
