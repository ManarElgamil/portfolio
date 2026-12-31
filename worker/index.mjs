// The only part of the site that runs on a server. It takes a letter from the form and emails it to Manar.
// Everything else is a plain file. Nothing is stored, and what people write is never logged.
//
// LETTERS_TO is a secret in Cloudflare: the inbox that receives the letters. It has to be a verified
// destination address there. Until it is set, the form falls back to the visitor's own email app.

const FROM = { email: 'letters@elgamil.dev', name: 'Portfolio letters' }
const SITES = ['https://manar.elgamil.dev', 'https://manarelgamil.dev', 'https://www.manarelgamil.dev']
const LIMIT = { name: 100, email: 200, message: 5000 }

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname !== '/api/letter') return env.ASSETS.fetch(request)

    const origin = request.headers.get('Origin')
    const allowed = SITES.includes(origin) || origin === url.origin
    const headers = { 'Cache-Control': 'no-store', Vary: 'Origin' }
    if (allowed) headers['Access-Control-Allow-Origin'] = origin
    const reply = (status, error) => Response.json(error ? { error } : { sent: true }, { status, headers })

    if (!allowed) return reply(403, 'origin')
    if (request.method === 'OPTIONS') {
      headers['Access-Control-Allow-Methods'] = 'POST'
      headers['Access-Control-Allow-Headers'] = 'Content-Type'
      return new Response(null, { status: 204, headers })
    }
    if (request.method !== 'POST') return reply(405, 'method')
    if (!env.LETTERS_TO) return reply(503, 'not set up')

    const { success } = await env.LETTER_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' })
    if (!success) return reply(429, 'too many')

    const letter = await read(request)
    if (!letter) return reply(400, 'letter')

    try {
      await env.EMAIL.send({
        from: FROM,
        to: env.LETTERS_TO,
        replyTo: letter.email,
        subject: `A letter from ${letter.name}`,
        text: `${letter.message}\n\n${letter.name}\n${letter.email}\n\nSent from the form on your site. Reply to write back to them.`,
      })
    } catch (e) {
      console.error('letter not sent', e?.code || e?.name)
      return reply(502, 'send')
    }
    return reply(200)
  },
}

// Returns a clean letter, or null when something is missing, too long or written by a bot.
async function read(request) {
  try {
    if (Number(request.headers.get('Content-Length')) > 30000) return null
    const data = await request.json()
    if (data.fold) return null // a hidden field that people never see
    const line = (v) => String(v ?? '').replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim()
    const name = line(data.name)
    const email = line(data.email)
    const message = String(data.message ?? '').trim()
    if (!name || !message || !/^[^\s@<>,;:"()]+@[^\s@<>,;:"()]+\.[^\s@<>,;:"()]+$/.test(email)) return null
    if (name.length > LIMIT.name || email.length > LIMIT.email || message.length > LIMIT.message) return null
    return { name, email, message }
  } catch {
    return null
  }
}
