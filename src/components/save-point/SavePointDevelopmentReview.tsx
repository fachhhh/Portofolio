import { useMemo, useState } from 'react'
import SavePointScreen, { type SavePointPresentationPhase } from '../../screens/SavePointScreen'
import { createDevelopmentContactDelivery, type DevelopmentDeliveryMode } from '../../services/contactDelivery'
import './SavePointDevelopmentReview.css'

interface SavePointDevelopmentReviewProps {
  onBack?: () => void
  interactionLocked?: boolean
  presentationPhase?: SavePointPresentationPhase
}

export default function SavePointDevelopmentReview(props: SavePointDevelopmentReviewProps) {
  const [mode, setMode] = useState<DevelopmentDeliveryMode>('success')
  const [submissionBusy, setSubmissionBusy] = useState(false)
  const deliveryService = useMemo(() => createDevelopmentContactDelivery(mode), [mode])
  const controlsLocked = Boolean(props.interactionLocked || submissionBusy)

  return (
    <>
      <SavePointScreen
        {...props}
        deliveryService={deliveryService}
        confirmationNote="Development simulation only. No real email was delivered."
        onSubmissionBusyChange={setSubmissionBusy}
      />
      <div className="save-point-dev-simulation" aria-label="Development delivery simulation">
        <span>DEV DELIVERY</span>
        <button type="button" aria-pressed={mode === 'success'} onClick={() => setMode('success')} disabled={controlsLocked}>SUCCESS</button>
        <button type="button" aria-pressed={mode === 'failure'} onClick={() => setMode('failure')} disabled={controlsLocked}>FAILURE</button>
      </div>
    </>
  )
}
