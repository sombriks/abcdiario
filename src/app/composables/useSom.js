import { ref, watch } from 'vue'

const ativo = ref(false)
let contextoAudio
let inicializado = false

const buffersProntos = new Map()
const dadosBrutos = new Map()
const carregamentos = new Map()

const LISTA_SONS = [
  ['erro', 'ahhh.m4a'],
  ['acerto', 'eeee.m4a'],
  ['fim-de-fase', 'palmas.m4a'],
  ['botao', 'clop.m4a'],
  ['letra', 'estalo.m4a'],
]

function obterContextoAudio() {
  if (typeof AudioContext === 'undefined') {
    throw new Error('A Web Audio API não está disponível neste navegador.')
  }
  contextoAudio ??= new AudioContext()
  return contextoAudio
}

async function obterBufferDecodificado(nome) {
  if (buffersProntos.has(nome)) {
    return buffersProntos.get(nome)
  }

  const dados = dadosBrutos.get(nome)
  if (!dados) return null

  const contexto = obterContextoAudio()
  // Faz uma cópia (slice) porque decodeAudioData "consome" o ArrayBuffer original
  const buffer = await contexto.decodeAudioData(dados.slice(0))
  buffersProntos.set(nome, buffer)
  dadosBrutos.delete(nome)
  return buffer
}

watch(
  ativo,
  (habilitado) => {
    if (!habilitado) {
      if (contextoAudio?.state === 'running') {
        void contextoAudio.suspend().catch((erro) => {
          console.error('Não foi possível suspender o áudio.', erro)
        })
      }
      return
    }

    const contexto = obterContextoAudio()
    if (contexto.state === 'suspended') {
      void contexto.resume().catch((erro) => {
        console.error('Não foi possível ativar o áudio.', erro)
      })
    }
  },
  { flush: 'sync' },
)

async function preCarregar(chave, caminho) {
  const nome = chave.trim()
  if (buffersProntos.has(nome) || dadosBrutos.has(nome)) return

  let carregamento = carregamentos.get(nome)
  if (!carregamento) {
    carregamento = (async () => {
      const arquivo = caminho.trim().replace(/^\/+/, '')
      const url = `${import.meta.env.BASE_URL}sons/${arquivo}`
      const resposta = await fetch(url)

      if (!resposta.ok) {
        throw new Error(`Erro HTTP ${resposta.status} ao buscar "${url}".`)
      }

      const dados = await resposta.arrayBuffer()
      dadosBrutos.set(nome, dados)

      // Tenta decodificar já no carregamento; se o navegador bloquear antes do clique,
      // ele decodificará automaticamente na primeira vez que tocar() for chamado.
      try {
        await obterBufferDecodificado(nome)
      } catch {
        // Ignora erro de decodificação pré-interação; dadosBrutos já está salvo
      }
    })()
    carregamentos.set(nome, carregamento)
  }

  try {
    await carregamento
  } finally {
    carregamentos.delete(nome)
  }
}

function inicializarSons() {
  if (inicializado) return
  inicializado = true

  void Promise.allSettled(
    LISTA_SONS.map(([chave, arquivo]) => preCarregar(chave, arquivo)),
  ).then((resultados) => {
    resultados.forEach((resultado) => {
      if (resultado.status === 'rejected') {
        console.error('[useSom] Falha no pré-carregamento:', resultado.reason)
      }
    })
  })
}

async function tocar(chave) {
  if (!ativo.value) return null

  if (typeof chave !== 'string' || !chave.trim()) {
    throw new TypeError('A chave do áudio deve ser uma string não vazia.')
  }

  const nome = chave.trim()

  // Se ainda estiver baixando no momento do clique, aguarda terminar
  if (carregamentos.has(nome)) {
    await carregamentos.get(nome)
  }

  const contexto = obterContextoAudio()
  if (contexto.state !== 'running') {
    await contexto.resume()
  }

  const buffer = await obterBufferDecodificado(nome)
  if (!buffer) {
    console.warn(
      `[useSom] O áudio "${nome}" não foi encontrado ou falhou ao carregar.`,
    )
    return null
  }

  const fonte = contexto.createBufferSource()
  fonte.buffer = buffer
  fonte.connect(contexto.destination)
  fonte.start()
  return fonte
}

export function useSom() {
  inicializarSons()
  return { ativo, tocar }
}
