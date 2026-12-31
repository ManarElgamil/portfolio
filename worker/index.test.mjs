import assert from 'node:assert/strict'
import { test } from 'node:test'
import worker from './index.mjs'

const good = { name: 'Test', email: 'test@example.com', message: 'Hello\nthere' }
const HOME = 'https://manar.elgamil.dev'

async function post(body, { origin = HOME, method = 'POST', env = {}, path = '/api/letter' } = {}) {
  const sent = []
  const res = await worker.fetch(
    new Request(HOME + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(origin && { Origin: origin }) },
      body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
    }),
    {
      LETTERS_TO: 'inbox@example.com',
      LETTER_LIMIT: { limit: async () => ({ success: true }) },
      EMAIL: { send: async (m) => sent.push(m) },
      ASSETS: { fetch: async () => new Response('page') },
      ...env,
    }
  )
  return { status: res.status, headers: res.headers, sent, res }
}

test('sends a letter that can be replied to', async () => {
  const { status, sent } = await post(good)
  assert.equal(status, 200)
  assert.equal(sent.length, 1)
  assert.equal(sent[0].to, 'inbox@example.com')
  assert.equal(sent[0].replyTo, good.email)
  assert.match(sent[0].text, /Hello\nthere/)
})

test('a visitor cannot choose who receives it or add lines to the subject', async () => {
  const { sent } = await post({ ...good, to: 'someone@else.com', name: 'A\r\nBcc: x@y.co' })
  assert.equal(sent[0].to, 'inbox@example.com')
  assert.doesNotMatch(sent[0].subject, /[\r\n]/)
})

test('refuses letters that are incomplete, too long, broken or from a bot', async () => {
  const bad = [
    { ...good, name: ' ' },
    { ...good, message: '' },
    { ...good, email: 'nope' },
    { ...good, email: 'a@b.co, c@d.co' },
    { ...good, message: 'x'.repeat(5001) },
    { ...good, message: 'x'.repeat(40000) },
    { ...good, fold: 'bot' },
    'not json',
    'null',
  ]
  for (const body of bad) {
    const { status, sent } = await post(body)
    assert.equal(status, 400, JSON.stringify(body).slice(0, 80))
    assert.equal(sent.length, 0)
  }
})

test('only answers the site itself', async () => {
  for (const origin of [null, 'https://example.com', 'https://manar.elgamil.dev.example.com']) {
    const { status, sent, headers } = await post(good, { origin })
    assert.equal(status, 403)
    assert.equal(sent.length, 0)
    assert.equal(headers.get('Access-Control-Allow-Origin'), null)
  }
  const old = 'https://manarelgamil.dev'
  assert.equal((await post(good, { origin: old })).headers.get('Access-Control-Allow-Origin'), old)
  assert.equal((await post(null, { origin: old, method: 'OPTIONS' })).status, 204)
  assert.equal((await post(null, { method: 'GET' })).status, 405)
})

test('says so when it could not send', async () => {
  const fail = async () => {
    throw Object.assign(new Error('no'), { code: 'E_TEST' })
  }
  assert.equal((await post(good, { env: { EMAIL: { send: fail } } })).status, 502)
  assert.equal((await post(good, { env: { LETTERS_TO: undefined } })).status, 503)
  assert.equal((await post(good, { env: { LETTER_LIMIT: { limit: async () => ({ success: false }) } } })).status, 429)
})

test('leaves every other address to the plain files', async () => {
  const { res } = await post(null, { method: 'GET', path: '/work' })
  assert.equal(await res.text(), 'page')
})
