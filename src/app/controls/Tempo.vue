<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import Pilula from '../elements/Pilula.vue'

const tempo = defineModel('tempo', { required: true, type: Number })
const props = defineProps({
  atraso: { type: Number, default: 0 },
  pausado: { type: Boolean, required: true },
})
const emit = defineEmits(['encerrado'])
const duracaoMaxima = ref(tempo.value ?? 0)
let timer
let prazo
let restanteMs = Math.max(0, Number(tempo.value) * 1000)
let atrasoRestanteMs = 0
let etapa = 'ocioso'
let atualizacaoInterna

function pararTimer() {
  if (timer !== undefined) clearTimeout(timer)
  timer = undefined
  prazo = undefined
}

function atualizarTempoInterno(novoTempo) {
  atualizacaoInterna = novoTempo
  tempo.value = novoTempo
  Promise.resolve().then(() => {
    if (atualizacaoInterna === novoTempo) atualizacaoInterna = undefined
  })
}

function encerrarContagem() {
  etapa = 'ocioso'
  prazo = undefined
  restanteMs = 0
  atrasoRestanteMs = 0
  atualizarTempoInterno(0)
  emit('encerrado')
}

function agendarProximaAtualizacao() {
  const restante = Math.max(0, prazo - performance.now())
  const atraso =
    restante === 0
      ? 0
      : etapa === 'atraso'
        ? restante
        : restante - (Math.ceil(restante / 1000) - 1) * 1000
  timer = setTimeout(agendarAtualizacao, atraso)
}

function agendarAtualizacao() {
  timer = undefined
  const agora = performance.now()

  if (etapa === 'atraso') {
    const fimDoAtraso = prazo
    atrasoRestanteMs = Math.max(0, fimDoAtraso - agora)
    if (atrasoRestanteMs === 0) {
      iniciarContagem(restanteMs, fimDoAtraso)
    } else {
      agendarProximaAtualizacao()
    }
    return
  }

  restanteMs = Math.max(0, prazo - agora)

  if (restanteMs === 0) {
    encerrarContagem()
    return
  }

  const segundosRestantes = Math.ceil(restanteMs / 1000)
  if (segundosRestantes !== tempo.value) {
    atualizarTempoInterno(segundosRestantes)
  }

  agendarProximaAtualizacao()
}

function iniciarContagem(duracaoMs = restanteMs, inicio = performance.now()) {
  pararTimer()
  restanteMs = Math.max(0, duracaoMs)
  if (restanteMs <= 0) {
    etapa = 'ocioso'
    return
  }

  etapa = 'contando'
  prazo = inicio + restanteMs
  restanteMs = Math.max(0, prazo - performance.now())
  if (restanteMs === 0) {
    encerrarContagem()
    return
  }
  agendarProximaAtualizacao()
}

function iniciarAtraso(duracaoMs) {
  pararTimer()
  atrasoRestanteMs = Math.max(0, duracaoMs)
  if (atrasoRestanteMs <= 0) {
    iniciarContagem(restanteMs)
    return
  }

  etapa = 'atraso'
  prazo = performance.now() + atrasoRestanteMs
  agendarProximaAtualizacao()
}

function prepararNovaContagem(novoTempo) {
  restanteMs =
    Number.isFinite(novoTempo) && novoTempo > 0 ? novoTempo * 1000 : 0
  const atraso =
    Number.isFinite(props.atraso) && props.atraso > 0 ? props.atraso : 0
  atrasoRestanteMs = atraso * 1000
  etapa = atrasoRestanteMs > 0 ? 'atraso' : 'contando'
  if (restanteMs > 0 && !props.pausado) retomarTimer()
  else pararTimer()
}

function retomarTimer() {
  if (restanteMs <= 0) return
  if (etapa === 'atraso' && atrasoRestanteMs > 0) {
    iniciarAtraso(atrasoRestanteMs)
  } else {
    iniciarContagem(restanteMs)
  }
}

function pausarTimer() {
  if (prazo === undefined) return
  const agora = performance.now()
  if (etapa === 'atraso') {
    atrasoRestanteMs = Math.max(0, prazo - agora)
    if (atrasoRestanteMs > 0) {
      pararTimer()
      return
    }
    const fimDoAtraso = prazo
    etapa = 'contando'
    prazo = fimDoAtraso + restanteMs
  }

  restanteMs = Math.max(0, prazo - agora)
  pararTimer()

  if (restanteMs === 0) {
    encerrarContagem()
  } else atualizarTempoInterno(Math.ceil(restanteMs / 1000))
}

watch(
  tempo,
  (novoTempo, tempoAnterior) => {
    if (Number.isFinite(novoTempo) && novoTempo > duracaoMaxima.value) {
      duracaoMaxima.value = novoTempo
    }

    if (atualizacaoInterna === novoTempo) {
      atualizacaoInterna = undefined
      return
    }

    prepararNovaContagem(novoTempo)
  },
  { flush: 'sync' },
)

watch(
  () => props.pausado,
  (pausado) => {
    if (pausado) pausarTimer()
    else retomarTimer()
  },
  { flush: 'sync' },
)

if (tempo.value > 0) prepararNovaContagem(tempo.value)

onBeforeUnmount(pararTimer)

const progresso = computed(() => {
  const atual = Number(tempo.value)
  if (!Number.isFinite(atual) || atual <= 0 || duracaoMaxima.value <= 0) {
    return 0
  }
  return Math.max(0, Math.min(100, (atual / duracaoMaxima.value) * 100))
})

const cor = computed(() => {
  const matiz = 120 + ((100 - progresso.value) / 100) * 240
  return `hsl(${matiz}, 100%, 40%)`
})
</script>

<template>
  <Pilula categoria="tempo" class="tempo">
    <div class="barra-tempo">
      <progress
        class="barra-tempo__acessivel"
        :value="progresso"
        max="100"
        aria-label="Tempo restante"
      />
      <div class="barra-tempo__trilho" aria-hidden="true">
        <div
          class="barra-tempo__preenchimento"
          :style="{ width: `${progresso}%`, backgroundColor: cor }"
        ></div>
      </div>
    </div>
  </Pilula>
</template>

<style scoped>
.barra-tempo {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
}

:deep(.pilula.tempo) {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
}

:deep(.pilula__conteudo) {
  flex: 1 1 0%;
  min-width: 0;
}

.barra-tempo__acessivel {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.barra-tempo__trilho {
  height: 0.6rem;
  overflow: hidden;
  border: 1px solid currentColor;
  border-radius: 999px;
}

.barra-tempo__preenchimento {
  height: 100%;
  border-radius: inherit;
  transition:
    width 1s linear,
    background-color 1s linear;
}

@media (prefers-reduced-motion: reduce) {
  .barra-tempo__preenchimento {
    transition-duration: 0.01ms;
  }
}
</style>
