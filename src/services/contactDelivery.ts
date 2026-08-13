import type { ContactDeliveryPayload, ContactDeliveryService } from '../types/contact'

export type DevelopmentDeliveryMode = 'success' | 'failure'

export function createDevelopmentContactDelivery(mode: DevelopmentDeliveryMode): ContactDeliveryService {
  return {
    submit(_values: ContactDeliveryPayload, signal: AbortSignal) {
      return new Promise((resolve, reject) => {
        const timer = window.setTimeout(() => {
          signal.removeEventListener('abort', abort)
          resolve(mode === 'success'
            ? { ok: true, receipt: 'development-contact-simulation' }
            : { ok: false, reason: 'The simulated delivery layer rejected this transmission.' })
        }, 520)

        const abort = () => {
          window.clearTimeout(timer)
          reject(new DOMException('Contact delivery cancelled', 'AbortError'))
        }
        signal.addEventListener('abort', abort, { once: true })
      })
    },
  }
}

type ContactEndpointError = 'VALIDATION_ERROR' | 'CONTACT_UNAVAILABLE' | 'RATE_LIMITED' | 'DELIVERY_FAILED'

const endpointMessages: Record<ContactEndpointError, string> = {
  VALIDATION_ERROR: 'The contact endpoint rejected the submitted fields.',
  CONTACT_UNAVAILABLE: 'Contact delivery is temporarily unavailable.',
  RATE_LIMITED: 'The contact endpoint is busy. Please wait before trying again.',
  DELIVERY_FAILED: 'The message could not be accepted for sending.',
}

function isEndpointError(value: unknown): value is ContactEndpointError {
  return typeof value === 'string' && value in endpointMessages
}

export function createProductionContactDelivery(timeoutMs = 12_000): ContactDeliveryService {
  return {
    async submit(values: ContactDeliveryPayload, signal: AbortSignal) {
      const controller = new AbortController()
      let timedOut = false
      const abort = () => controller.abort()
      const timer = window.setTimeout(() => {
        timedOut = true
        controller.abort()
      }, timeoutMs)
      signal.addEventListener('abort', abort, { once: true })

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
          signal: controller.signal,
        })
        const body = await response.json().catch(() => null) as { ok?: unknown; code?: unknown } | null
        if (response.ok && body?.ok === true) return { ok: true, receipt: values.submissionId }
        const code = body && isEndpointError(body.code) ? body.code : 'DELIVERY_FAILED'
        return { ok: false, reason: endpointMessages[code] }
      } catch (error) {
        if (signal.aborted) throw new DOMException('Contact delivery cancelled', 'AbortError')
        return {
          ok: false,
          reason: timedOut
            ? 'The contact endpoint did not respond in time.'
            : 'The contact endpoint could not be reached.',
        }
      } finally {
        window.clearTimeout(timer)
        signal.removeEventListener('abort', abort)
      }
    },
  }
}
