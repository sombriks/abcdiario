import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const configFile = fileURLToPath(
  new URL('../src/config/vite.config.js', import.meta.url),
)

function createStorage(fases) {
  let valor = JSON.stringify(fases)
  return {
    getItem() {
      return valor
    },
    setItem(_, novoValor) {
      valor = novoValor
    },
  }
}

function deferred() {
  let resolve
  const promise = new Promise((resolver) => {
    resolve = resolver
  })
  return { promise, resolve }
}

async function waitFor(predicate) {
  for (let tentativa = 0; tentativa < 20; tentativa += 1) {
    if (predicate()) return
    await new Promise((resolve) => setTimeout(resolve, 0))
  }
  assert.fail('A reconciliação não foi concluída')
}

async function loadFase(storage, fetchImpl) {
  const descritorStorage = Object.getOwnPropertyDescriptor(
    globalThis,
    'localStorage',
  )
  const fetchOriginal = globalThis.fetch
  const servidor = await createServer({
    configFile,
    server: { middlewareMode: true },
    appType: 'custom',
  })

  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: storage,
  })
  globalThis.fetch = fetchImpl

  try {
    const { useFase } = await servidor.ssrLoadModule('/composables/useFase.js')
    return {
      useFase,
      async close() {
        await servidor.close()
        globalThis.fetch = fetchOriginal
        if (descritorStorage) {
          Object.defineProperty(globalThis, 'localStorage', descritorStorage)
        } else {
          delete globalThis.localStorage
        }
      },
    }
  } catch (erro) {
    await servidor.close()
    globalThis.fetch = fetchOriginal
    if (descritorStorage) {
      Object.defineProperty(globalThis, 'localStorage', descritorStorage)
    } else {
      delete globalThis.localStorage
    }
    throw erro
  }
}

test('reconcilia a fase sem perder liberação, progresso ou referências locais', async () => {
  const storage = createStorage([
    {
      id: 20261216,
      liberada: true,
      campoLocal: 'preservar',
      missoes: [
        {
          categoria: 'palavra',
          quantidade: 5,
          completa: true,
          campoLocal: 'preservar',
        },
        { categoria: 'local', quantidade: 1, completa: true },
      ],
      custos: [{ categoria: 'substantivo', quantidade: 1 }],
    },
    { id: 20261215, liberada: false, missoes: [], custos: [] },
  ])
  const requisicao = deferred()
  const ambiente = await loadFase(storage, () => requisicao.promise)

  try {
    const { stages, current } = ambiente.useFase()
    const faseLocal = stages.value[0]
    const missaoLocal = faseLocal.missoes[0]
    faseLocal.liberada = false
    missaoLocal.completa = false
    current.value = faseLocal

    requisicao.resolve({
      ok: true,
      json: async () => ({
        id: 20261216,
        liberada: true,
        titulo: 'Título atualizado',
        missoes: [
          {
            categoria: 'palavra',
            quantidade: 10,
            completa: true,
            descricao: 'Atualizada',
          },
          { categoria: 'objetivo', quantidade: 2, completa: false },
        ],
        custos: [{ categoria: 'substantivo', quantidade: 3 }],
      }),
    })

    await waitFor(
      () => JSON.parse(storage.getItem())[0].missoes[0].quantidade === 10,
    )

    assert.equal(stages.value[0], faseLocal)
    assert.equal(current.value, faseLocal)
    assert.equal(faseLocal.liberada, false)
    assert.equal(faseLocal.campoLocal, 'preservar')
    assert.equal(faseLocal.titulo, 'Título atualizado')
    assert.equal(faseLocal.missoes[0], missaoLocal)
    assert.deepEqual(faseLocal.missoes, [
      {
        categoria: 'palavra',
        quantidade: 10,
        completa: false,
        descricao: 'Atualizada',
        campoLocal: 'preservar',
      },
      { categoria: 'local', quantidade: 1, completa: true },
      { categoria: 'objetivo', quantidade: 2, completa: false },
    ])
    assert.deepEqual(faseLocal.custos, [
      { categoria: 'substantivo', quantidade: 3 },
    ])
    assert.equal(stages.value[1].id, 20261215)
    assert.equal(JSON.parse(storage.getItem())[0].missoes[0].completa, false)
  } finally {
    await ambiente.close()
  }
})

test('adiciona a fase recebida quando ainda não existe localmente', async () => {
  const storage = createStorage([
    { id: 20261215, liberada: true, missoes: [], custos: [] },
  ])
  const requisicao = deferred()
  const ambiente = await loadFase(storage, () => requisicao.promise)

  try {
    const { stages } = ambiente.useFase()
    const faseLocal = stages.value[0]
    requisicao.resolve({
      ok: true,
      json: async () => ({
        id: 20261216,
        liberada: false,
        missoes: [{ categoria: 'palavra', quantidade: 10, completa: false }],
        custos: [],
      }),
    })

    await waitFor(() => stages.value.length === 2)

    assert.equal(stages.value[0], faseLocal)
    assert.deepEqual(stages.value[1], {
      id: 20261216,
      liberada: false,
      missoes: [{ categoria: 'palavra', quantidade: 10, completa: false }],
      custos: [],
    })
    assert.equal(JSON.parse(storage.getItem()).length, 2)
  } finally {
    await ambiente.close()
  }
})

test('mantém as fases locais se a resposta for inválida ou o fetch falhar', async () => {
  const fasesLocais = [
    { id: 20261216, liberada: true, missoes: [], custos: [] },
  ]

  for (const falhar of [false, true]) {
    const storage = createStorage(fasesLocais)
    const requisicaoConcluida = deferred()
    const ambiente = await loadFase(storage, async () => {
      if (falhar) {
        requisicaoConcluida.resolve()
        throw new Error('falha simulada')
      }

      return {
        ok: true,
        json: async () => {
          requisicaoConcluida.resolve()
          return { titulo: 'Resposta sem identificador' }
        },
      }
    })

    try {
      ambiente.useFase()
      await requisicaoConcluida.promise
      await new Promise((resolve) => setTimeout(resolve, 0))
      assert.deepEqual(JSON.parse(storage.getItem()), fasesLocais)
    } finally {
      await ambiente.close()
    }
  }
})
