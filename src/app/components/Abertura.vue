<script setup>
import Botao from '../elements/Botao.vue'
import Icone from '../elements/Icone.vue'
import { useComponente } from '../composables/useComponente.js'
import { useSom } from '../composables/useSom.js'

const { composicaoAtual } = useComponente()
const { ativo } = useSom()

function iniciar() {
  ativo.value = true
  composicaoAtual.value = 'FaseSelecao'
}
</script>
<template>
  <div class="abertura">
    <div aria-label="Logo do ABC Diário" class="logo" role="img"></div>
    <div class="acao">
      <Botao categoria="iniciar" @click="iniciar">
        <Icone categoria="iniciar" />
      </Botao>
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
  0% {
    opacity: 0;
    transform: translateY(calc(-100vh - 100%)) scale(0);
  }

  60% {
    opacity: 1;
    transform: translateY(4rem) scale(4);
  }

  80% {
    transform: translateY(-1rem) scale(1.8);
  }

  100% {
    opacity: 1;
    transform: translateY(0) scale(2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .logo,
  .acao {
    animation: none;
    opacity: 1;
    transform: none;
  }

  .acao {
    transform: scale(2);
  }
}
</style>
