export type ContactFormValues = {
  name: string
  email: string
  message: string
}

export type ContactDeliveryPayload = ContactFormValues & {
  website: string
  submissionId: string
}

export type ContactField = keyof ContactFormValues
export type ContactErrors = Partial<Record<ContactField, string>>

export type ContactDeliveryResult =
  | { ok: true; receipt: string }
  | { ok: false; reason: string }

export interface ContactDeliveryService {
  submit(values: ContactDeliveryPayload, signal: AbortSignal): Promise<ContactDeliveryResult>
}

export type ContactSubmissionState =
  | { status: 'idle' }
  | { status: 'validating' }
  | { status: 'transmitting' }
  | { status: 'success'; phase: 'flight' | 'complete'; receipt: string }
  | { status: 'failure'; message: string }
