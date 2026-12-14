<script setup>
import { defineProps } from 'vue'

const props = defineProps({ visivel: { required: true, type: Boolean } })
</script>

<template>
  <Transition name="overlay">
    <div v-if="props.visivel" class="overlay">
      <slot />
    </div>
  </Transition>
</template>

<style scoped>
.overlay.overlay-leave-active {
  animation: desaparece 0.4s ease-out both;
}

.overlay {
  position: fixed;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: color-mix(in srgb, var(--fg) 33%, transparent);
  animation: aparece 0.4s ease-out 0.4s both;
}

@keyframes aparece {
  from {
    transform: scale(0);
    width: 0;
    height: 0;
    opacity: 0;
    inset: 50%;
  }

  to {
    transform: scale(1);
    width: 100%;
    height: 100%;
    opacity: 1;
    inset: 0;
  }
}

@keyframes desaparece {
  from {
    transform: scale(1);
    width: 100%;
    height: 100%;
    opacity: 1;
    inset: 0;
  }

  to {
    transform: scale(0);
    width: 0;
    height: 0;
    opacity: 0;
    inset: 50%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .overlay,
  .overlay.overlay-enter-active,
  .overlay.overlay-leave-active {
    animation: none;
  }
}
</style>
