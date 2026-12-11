<script setup>
import Botao from '../elements/Botao.vue'
</script>
<template>
  <div class="abertura">
    <div class="logo" role="img" aria-label="Logo do ABC Diário"></div>
    <div class="acao">
      <Botao />
    </div>
  </div>
</template>

<style scoped>
.abertura {
  --duracao-entrada: 700ms;

  display: flex;
  flex-direction: column;
  justify-content: start;
  align-content: center;
}

.logo {
  width: min(80vw, 24rem);
  aspect-ratio: 1;
  margin-inline: auto;
  background-image: url('/logo.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  animation: entrada-logo var(--duracao-entrada) ease-out both;
}

.acao {
  display: flex;
  justify-content: center;
  animation: entrada-acao var(--duracao-entrada) ease-out var(--duracao-entrada)
    both;
}

@keyframes entrada-logo {
  0% {
    opacity: 0;
    transform: scale(0);
  }

  60% {
    opacity: 1;
    transform: scale(1.8);
  }

  80%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes entrada-acao {
  from {
    opacity: 0;
    transform: translateY(calc(-100vh - 100%));
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .logo,
  .acao {
    animation: none;
    opacity: 1;
    transform: none;
  }
}
</style>
