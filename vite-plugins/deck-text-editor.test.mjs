import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { test } from 'node:test'
import { readJson } from './deck-text-editor.mjs'

function fakeRequest(chunks) {
  const request = new EventEmitter()
  queueMicrotask(() => {
    for (const chunk of chunks) request.emit('data', chunk)
    request.emit('end')
  })
  return request
}

test('readJson keeps multi-byte characters split across chunks', async () => {
  const source = 'heading={"使っているサービスが\\nOAuthに対応していない"} ③ 公式情報 '.repeat(2000)
  const bytes = Buffer.from(JSON.stringify({ source }), 'utf8')
  // Cut every 7 bytes so most Japanese characters straddle a boundary.
  const chunks = []
  for (let i = 0; i < bytes.length; i += 7) chunks.push(bytes.subarray(i, i + 7))
  const parsed = await readJson(fakeRequest(chunks))
  assert.equal(parsed.source, source)
  assert.ok(!parsed.source.includes('�'))
})

test('readJson rejects bodies over the size limit', async () => {
  const big = Buffer.alloc(4_000_001, 0x61)
  await assert.rejects(readJson(fakeRequest([big])), /大きすぎます/)
})
