const MAX_BODY_BYTES = 12_000
const MAX_NAME_LENGTH = 100
const MAX_EMAIL_LENGTH = 254
const MAX_MESSAGE_LENGTH = 3_000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const ALLOWED_FIELDS = new Set(['name', 'email', 'message', 'website', 'submissionId'])

type ContactErrorCode = 'VALIDATION_ERROR' | 'CONTACT_UNAVAILABLE' | 'RATE_LIMITED' | 'DELIVERY_FAILED'

type ContactPayload = {
  name: string
  email: string
  message: string
  website: string
  submissionId: string
}

type ContactEnvironment = {
  RESEND_API_KEY?: string
  CONTACT_TO_EMAIL?: string
  CONTACT_FROM_EMAIL?: string
  CONTACT_FROM_NAME?: string
}

const responseHeaders = {
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json; charset=utf-8',
}

function jsonResponse(body: { ok: true } | { ok: false; code: ContactErrorCode }, status: number, extraHeaders?: HeadersInit) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...responseHeaders, ...extraHeaders },
  })
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parsePayload(value: unknown): ContactPayload | null {
  if (!isRecord(value) || Object.keys(value).some((key) => !ALLOWED_FIELDS.has(key))) return null
  if (typeof value.website !== 'string') return null

  // A convincing success response gives automated submissions no signal while sending nothing.
  if (value.website.trim()) {
    return {
      name: '',
      email: '',
      message: '',
      website: value.website,
      submissionId: '',
    }
  }

  if (
    typeof value.name !== 'string'
    || typeof value.email !== 'string'
    || typeof value.message !== 'string'
    || typeof value.submissionId !== 'string'
  ) return null

  const name = value.name.trim()
  const email = value.email.trim()
  const message = value.message.trim()
  const hasHeaderControls = /[\r\n\u0000-\u001f\u007f]/.test(name)

  if (!name || name.length > MAX_NAME_LENGTH || hasHeaderControls) return null
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) return null
  if (!message || message.length > MAX_MESSAGE_LENGTH) return null
  if (!UUID_PATTERN.test(value.submissionId)) return null

  return { name, email, message, website: '', submissionId: value.submissionId }
}

function buildEmail(payload: ContactPayload, submittedAt: string) {
  const safeName = escapeHtml(payload.name)
  const safeEmail = escapeHtml(payload.email)
  const safeMessage = escapeHtml(payload.message).replace(/\r?\n/g, '<br>')

  return {
    subject: `Portfolio message - ${payload.name}`,
    text: [
      'PORTFOLIO CONTACT',
      '',
      'NAME',
      payload.name,
      '',
      'EMAIL',
      payload.email,
      '',
      'MESSAGE',
      payload.message,
      '',
      `SUBMITTED ${submittedAt}`,
    ].join('\n'),
    html: [
      '<main style="font-family:Arial,sans-serif;color:#0A090B;line-height:1.5">',
      '<h1 style="font-size:20px">PORTFOLIO CONTACT</h1>',
      `<p><strong>NAME</strong><br>${safeName}</p>`,
      `<p><strong>EMAIL</strong><br>${safeEmail}</p>`,
      `<p><strong>MESSAGE</strong><br>${safeMessage}</p>`,
      `<p style="font-size:12px"><strong>SUBMITTED</strong><br>${escapeHtml(submittedAt)}</p>`,
      '</main>',
    ].join(''),
  }
}

function stripQuotes(value: string | undefined) {
  if (!value) return ''
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"'))
    || (trimmed.startsWith("'") && trimmed.endsWith("'"))
    || (trimmed.startsWith('`') && trimmed.endsWith('`'))
  ) {
    return trimmed.slice(1, -1).trim()
  }
  return trimmed
}

function parseFromSetting(rawFrom: string, rawFromName: string) {
  const cleanedFrom = stripQuotes(rawFrom)
  const cleanedName = stripQuotes(rawFromName).replace(/[\r\n<>]/g, ' ').trim().slice(0, 80)
  const angleMatch = cleanedFrom.match(/^(.*?)\s*<([^\s<>@]+@[^\s<>@]+\.[^\s<>@]+)>$/)
  if (angleMatch) {
    const embeddedName = angleMatch[1].replace(/["'\r\n<>]/g, ' ').trim().slice(0, 80)
    const email = angleMatch[2].trim()
    const name = cleanedName || embeddedName
    return { email, formatted: name ? `${name} <${email}>` : email }
  }
  return {
    email: cleanedFrom,
    formatted: cleanedName ? `${cleanedName} <${cleanedFrom}>` : cleanedFrom,
  }
}

export async function handleContactRequest(
  request: Request,
  environment: ContactEnvironment = process.env,
  providerFetch: typeof fetch = fetch,
) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 405, { Allow: 'POST' })
  }

  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
    return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 415)
  }

  const declaredLength = Number(request.headers.get('content-length') ?? 0)
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 413)
  }

  let rawBody: string
  try {
    rawBody = await request.text()
  } catch {
    return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 400)
  }
  if (!rawBody || new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 413)
  }

  let decoded: unknown
  try {
    decoded = JSON.parse(rawBody)
  } catch {
    return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 400)
  }

  const payload = parsePayload(decoded)
  if (!payload) return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 400)
  if (payload.website) return jsonResponse({ ok: true }, 200)

  const apiKey = stripQuotes(environment.RESEND_API_KEY)
  const to = stripQuotes(environment.CONTACT_TO_EMAIL)
  const parsedFrom = parseFromSetting(environment.CONTACT_FROM_EMAIL ?? '', environment.CONTACT_FROM_NAME ?? '')
  const fromEmail = parsedFrom.email
  const toValid = Boolean(to && EMAIL_PATTERN.test(to))
  const fromValid = Boolean(fromEmail && EMAIL_PATTERN.test(fromEmail))
  if (!apiKey || !toValid || !fromValid) {
    console.error('[contact] CONTACT_UNAVAILABLE', {
      hasApiKey: Boolean(apiKey),
      hasTo: Boolean(to),
      toValid,
      hasFrom: Boolean(fromEmail),
      fromValid,
    })
    return jsonResponse({ ok: false, code: 'CONTACT_UNAVAILABLE' }, 503)
  }

  const from = parsedFrom.formatted
  const email = buildEmail(payload, new Date().toISOString())

  let providerResponse: Response
  try {
    providerResponse = await providerFetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `portfolio-contact/${payload.submissionId}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
    })
  } catch {
    console.error('[contact] PROVIDER_FETCH_ERROR')
    return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502)
  }

  if (providerResponse.status === 429) {
    console.warn('[contact] PROVIDER_RATE_LIMITED')
    return jsonResponse({ ok: false, code: 'RATE_LIMITED' }, 429)
  }
  if (!providerResponse.ok) {
    const errText = await providerResponse.text().catch(() => '')
    console.error('[contact] PROVIDER_REJECTED', {
      status: providerResponse.status,
      detail: errText.slice(0, 300),
    })
    return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502)
  }

  const providerBody = await providerResponse.json().catch(() => null) as { id?: unknown } | null
  if (!providerBody || typeof providerBody.id !== 'string' || !providerBody.id) {
    return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502)
  }

  return jsonResponse({ ok: true }, 200)
}

export default {
  fetch(request: Request) {
    return handleContactRequest(request, process.env, fetch)
  },
}
