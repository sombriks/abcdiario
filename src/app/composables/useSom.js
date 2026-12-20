import { ref, watch } from 'vue'

const ativo = ref(false)
let contextoAudio
const audios = new Map()
const carregamentos = new Map()

function obterContextoAudio() {
  if (typeof AudioContext === 'undefined') {
    throw new Error('A Web Audio API não está disponível neste navegador.')
  }
  contextoAudio ??= new AudioContext()
  return contextoAudio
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

export function useSom() {
  async function preCarregar(chave, caminho) {
    if (typeof chave !== 'string' || !chave.trim()) {
      throw new TypeError('A chave do áudio deve ser uma string não vazia.')
    }
    if (typeof caminho !== 'string' || !caminho.trim()) {
      throw new TypeError('O caminho do áudio deve ser uma string não vazia.')
    }
    const nome = chave.trim()
    if (audios.has(nome)) return

    let carregamento = carregamentos.get(nome)
    if (!carregamento) {
      carregamento = (async () => {
        const arquivo = caminho.trim().replace(/^\/+/, '')
        const resposta = await fetch(`${import.meta.env.BASE_URL}${arquivo}`)
        if (!resposta.ok) {
          throw new Error(`Não foi possível carregar o áudio "${nome}".`)
        }

        const dados = await resposta.arrayBuffer()
        const buffer = await obterContextoAudio().decodeAudioData(dados)
        audios.set(nome, buffer)
      })()
      carregamentos.set(nome, carregamento)
    }

    try {
      await carregamento
    } finally {
      carregamentos.delete(nome)
    }
  }

  async function tocar(chave) {
    if (typeof chave !== 'string' || !chave.trim()) {
      throw new TypeError('A chave do áudio deve ser uma string não vazia.')
    }

    const nome = chave.trim()
    const buffer = audios.get(nome)
    if (!buffer) throw new Error(`O áudio "${nome}" não foi pré-carregado.`)
    if (!ativo.value) return null

    const contexto = obterContextoAudio()
    if (contexto.state !== 'running') await contexto.resume()
    if (contexto.state !== 'running') {
      throw new Error('O contexto de áudio não está ativo.')
    }

    const fonte = contexto.createBufferSource()
    fonte.buffer = buffer
    fonte.connect(contexto.destination)
    fonte.start()
    return fonte
  }

  return { ativo, preCarregar, tocar }
}
