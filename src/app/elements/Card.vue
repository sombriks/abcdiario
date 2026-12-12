<template>
  <fieldset>
    <legend>
      <slot name="title" />
    </legend>
    <slot />
  </fieldset>
</template>

<style scoped>
fieldset {
  min-width: 0;
  margin: 0;
  padding: 1rem;
  color: var(--fg);
  border: 2px solid var(--fg);
  border-radius: 0.5rem;
  background-color: var(--bg-card);
  box-shadow: var(--shadow-card);
}

legend {
  margin-inline: auto;
  text-align: center;
}
</style>
