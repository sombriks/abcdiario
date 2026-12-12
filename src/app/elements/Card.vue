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
  border: 2px solid #3f4638;
  border-radius: 0.5rem;
  background-color: #fff;
  box-shadow: 0.3rem 0.3rem 0.3rem rgb(0 0 0 / 35%);
}
</style>
