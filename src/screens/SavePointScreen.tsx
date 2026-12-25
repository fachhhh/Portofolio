import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import BackControl from '../components/BackControl'
import ImpactButton from '../components/ImpactButton'
import SoundToggle from '../components/SoundToggle'
import PaperFlight from '../components/save-point/PaperFlight'
import { playSound } from '../lib/sound'
import { useReducedMotion } from '../lib/reducedMotion'
import { createProductionContactDelivery } from '../services/contactDelivery'
import type { ContactDeliveryService, ContactErrors, ContactField, ContactFormValues, ContactSubmissionState } from '../types/contact'
import './SavePointScreen.css'

const INITIAL_VALUES: ContactFormValues = { name: '', email: '', message: '' }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type SavePointPresentationPhase = 'active' | 'revealing' | 'closing'

interface SavePointScreenProps {
  onBack?: () => void
  interactionLocked?: boolean
  presentationPhase?: SavePointPresentationPhase
  deliveryService?: ContactDeliveryService
  confirmationNote?: string
  onSubmissionBusyChange?: (busy: boolean) => void
}

function validate(values: ContactFormValues): ContactErrors {
  const errors: ContactErrors = {}
  const name = values.name.trim()
  const email = values.email.trim()
  const message = values.message.trim()
  if (!name) errors.name = 'Enter your name.'
  else if (name.length > 100) errors.name = 'Keep your name within 100 characters.'
  if (!email) errors.email = 'Enter your email address.'
  else if (email.length > 254 || !EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address.'
  if (!message) errors.message = 'Write a message before sending.'
  else if (message.length > 3000) errors.message = 'Keep your message within 3000 characters.'
  return errors
}

const stateLabel = (state: ContactSubmissionState) => {
  if (state.status === 'validating') return 'VALIDATING'
  if (state.status === 'transmitting') return 'TRANSMITTING'
  if (state.status === 'failure') return 'TRANSMISSION FAILED'
  if (state.status === 'success') return state.phase === 'flight' ? 'DISPATCHING' : 'SAVE COMPLETE'
  return 'READY'
}

export default function SavePointScreen({
  onBack,
  interactionLocked = false,
  presentationPhase = 'active',
  deliveryService: providedDeliveryService,
  confirmationNote,
  onSubmissionBusyChange,
}: SavePointScreenProps) {
  const reducedMotion = useReducedMotion()
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES)
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [submission, setSubmission] = useState<ContactSubmissionState>({ status: 'idle' })
  const operationRef = useRef(false)
  const submissionIdRef = useRef(crypto.randomUUID())
  const abortRef = useRef<AbortController | null>(null)
  const fieldRefs = useRef<Record<ContactField, HTMLInputElement | HTMLTextAreaElement | null>>({ name: null, email: null, message: null })
  const retryControlRef = useRef<HTMLSpanElement>(null)
  const sendAnotherRef = useRef<HTMLButtonElement>(null)
  const initiallyLockedRef = useRef(interactionLocked)
  const wasLockedRef = useRef(interactionLocked)

  const criticalInteraction = submission.status === 'validating'
    || submission.status === 'transmitting'
    || (submission.status === 'success' && submission.phase === 'flight')
  const screenLocked = interactionLocked || criticalInteraction

  const deliveryService = useMemo(
    () => providedDeliveryService ?? createProductionContactDelivery(),
    [providedDeliveryService],
  )

  useEffect(() => {
    onSubmissionBusyChange?.(criticalInteraction)
  }, [criticalInteraction, onSubmissionBusyChange])

  useEffect(() => () => abortRef.current?.abort(), [])

  useEffect(() => {
    if (wasLockedRef.current && !interactionLocked) {
      requestAnimationFrame(() => fieldRefs.current.name?.focus({ preventScroll: true }))
    } else if (!initiallyLockedRef.current && !interactionLocked) {
      fieldRefs.current.name?.focus({ preventScroll: true })
    }
    wasLockedRef.current = interactionLocked
  }, [interactionLocked])

  useEffect(() => {
    if (!onBack) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || screenLocked) return
      event.preventDefault()
      onBack()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onBack, screenLocked])

  useEffect(() => {
    if (submission.status !== 'failure') return
    const frame = requestAnimationFrame(() => retryControlRef.current?.querySelector('button')?.focus({ preventScroll: true }))
    return () => cancelAnimationFrame(frame)
  }, [submission.status])

  const updateField = useCallback((field: ContactField, value: string) => {
    if (screenLocked) return
    if (submission.status === 'failure') submissionIdRef.current = crypto.randomUUID()
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (submission.status === 'failure') setSubmission({ status: 'idle' })
  }, [screenLocked, submission.status])

  const submit = useCallback(async () => {
    if (operationRef.current || screenLocked) return
    operationRef.current = true
    setSubmission({ status: 'validating' })
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const invalidField = (['name', 'email', 'message'] as ContactField[]).find((field) => nextErrors[field])
    if (invalidField) {
      setSubmission({ status: 'idle' })
      operationRef.current = false
      requestAnimationFrame(() => fieldRefs.current[invalidField]?.focus())
      return
    }
    const controller = new AbortController()
    abortRef.current = controller
    setSubmission({ status: 'transmitting' })
    try {
      const result = await deliveryService.submit({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        website,
        submissionId: submissionIdRef.current,
      }, controller.signal)
      if (result.ok) {
        playSound('paperFlight')
        setSubmission({ status: 'success', phase: 'flight', receipt: result.receipt })
      } else {
        setSubmission({ status: 'failure', message: result.reason })
        operationRef.current = false
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setSubmission({ status: 'failure', message: 'The contact layer could not complete the transmission.' })
      operationRef.current = false
    } finally {
      abortRef.current = null
    }
  }, [deliveryService, screenLocked, values, website])

  const handleSubmit = useCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void submit()
  }, [submit])

  const completeFlight = useCallback(() => {
    setSubmission((current) => current.status === 'success'
      ? { ...current, phase: 'complete' }
      : current)
    operationRef.current = false
    requestAnimationFrame(() => sendAnotherRef.current?.focus({ preventScroll: true }))
  }, [])

  const sendAnother = useCallback(() => {
    if (operationRef.current) return
    setValues(INITIAL_VALUES)
    setWebsite('')
    submissionIdRef.current = crypto.randomUUID()
    setErrors({})
    setSubmission({ status: 'idle' })
    requestAnimationFrame(() => fieldRefs.current.name?.focus({ preventScroll: true }))
  }, [])

  const status = stateLabel(submission)
  const inputDisabled = interactionLocked || criticalInteraction || submission.status === 'success'

  return (
    <main
      className="save-point-screen texture-grain"
      data-save-point-presentation={presentationPhase}
      data-submission-status={submission.status}
      data-reduced-motion={reducedMotion || undefined}
      aria-busy={screenLocked || undefined}
    >
      <header className="save-point-header">
        <div>
          <span>SAVE POINT / 06</span>
          <h1>SAVE<br />POINT</h1>
        </div>
        <div className="save-point-header__tools">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <SoundToggle compact />
            {onBack && <BackControl onBack={() => { if (!screenLocked) onBack() }} />}
          </div>
          <div className="save-point-status" aria-live="polite">
            <span>CONTACT TERMINAL</span>
            <strong>{status}</strong>
          </div>
        </div>
      </header>

      <div className="save-point-layout">
        <section className="save-point-message" aria-labelledby="save-point-message-title">
          <div className="save-point-section-heading">
            <span>01 / DIRECT LINE</span>
            <h2 id="save-point-message-title">SEND A MESSAGE</h2>
          </div>

          {submission.status === 'success' && submission.phase === 'complete' ? (
            <div className="save-point-confirmation" role="status" aria-live="polite">
              <span>CHECKPOINT REGISTERED</span>
              <h2>SAVE COMPLETE</h2>
              <p>Your message was accepted for sending.</p>
              {confirmationNote && <small>{confirmationNote}</small>}
              <button ref={sendAnotherRef} type="button" onClick={sendAnother}>SEND ANOTHER</button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="save-point-form">
              <div className="save-point-honeypot" aria-hidden="true">
                <label htmlFor="save-point-website">Website</label>
                <input
                  id="save-point-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  disabled={inputDisabled}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>
              <div className="save-point-field" data-invalid={Boolean(errors.name) || undefined}>
                <label htmlFor="save-point-name">NAME</label>
                <input
                  ref={(element) => { fieldRefs.current.name = element }}
                  id="save-point-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={values.name}
                  disabled={inputDisabled}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'save-point-name-error' : undefined}
                  onChange={(event) => updateField('name', event.target.value)}
                />
                {errors.name && <p id="save-point-name-error" role="alert">{errors.name}</p>}
              </div>

              <div className="save-point-field" data-invalid={Boolean(errors.email) || undefined}>
                <label htmlFor="save-point-email">EMAIL</label>
                <input
                  ref={(element) => { fieldRefs.current.email = element }}
                  id="save-point-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={values.email}
                  disabled={inputDisabled}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'save-point-email-error' : undefined}
                  onChange={(event) => updateField('email', event.target.value)}
                />
                {errors.email && <p id="save-point-email-error" role="alert">{errors.email}</p>}
              </div>

              <div className="save-point-field save-point-field--message" data-invalid={Boolean(errors.message) || undefined}>
                <label htmlFor="save-point-message">MESSAGE</label>
                <textarea
                  ref={(element) => { fieldRefs.current.message = element }}
                  id="save-point-message"
                  name="message"
                  required
                  maxLength={3000}
                  rows={7}
                  value={values.message}
                  disabled={inputDisabled}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'save-point-message-error' : 'save-point-message-count'}
                  onChange={(event) => updateField('message', event.target.value)}
                />
                <span id="save-point-message-count" className="save-point-field__count">{values.message.length} / 3000</span>
                {errors.message && <p id="save-point-message-error" role="alert">{errors.message}</p>}
              </div>

              <div className="save-point-form__actions">
                {submission.status === 'failure' ? (
                  <>
                    <div className="save-point-failure" role="alert">
                      <strong>TRANSMISSION FAILED</strong>
                      <span>{submission.message}</span>
                    </div>
                    <span ref={retryControlRef} className="save-point-retry-control">
                    <ImpactButton type="button" label="TRY AGAIN" onClick={() => void submit()} />
                    </span>
                  </>
                ) : (
                  <ImpactButton
                    type="submit"
                    label={submission.status === 'transmitting' ? 'TRANSMITTING' : 'SEND MESSAGE'}
                    loading={submission.status === 'validating' || submission.status === 'transmitting'}
                    disabled={criticalInteraction || submission.status === 'success'}
                  />
                )}
              </div>
            </form>
          )}
        </section>

        <aside className="save-point-profile" aria-label="Profile copy and external links">
          <div className="save-point-profile__identity">
            <span>PROFILE COPY</span>
            <h2>HADYAN<br />FACHRI</h2>
            <p>Data, systems, and interfaces.</p>
            <a className="save-point-action" href="/fachri%27s%20cv.pdf" download="fachri's cv.pdf">DOWNLOAD CV</a>
          </div>
          <nav className="save-point-links" aria-label="Elsewhere">
            <span>ELSEWHERE</span>
            <a href="https://github.com/fachhhh" target="_blank" rel="noopener noreferrer" aria-label="Open Hadyan Fachri on GitHub in a new tab">GITHUB <b aria-hidden="true">↗</b></a>
            <a href="https://www.linkedin.com/in/hadyanfachri/" target="_blank" rel="noopener noreferrer" aria-label="Open Hadyan Fachri on LinkedIn in a new tab">LINKEDIN <b aria-hidden="true">↗</b></a>
          </nav>
        </aside>
      </div>

      {submission.status === 'success' && submission.phase === 'flight' && (
        <PaperFlight reducedMotion={reducedMotion} onComplete={completeFlight} />
      )}
    </main>
  )
}
