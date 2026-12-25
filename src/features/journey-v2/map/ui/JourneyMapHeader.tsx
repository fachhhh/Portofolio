import BackControl from '../../../../components/BackControl'
import SoundToggle from '../../../../components/SoundToggle'
import { playSound } from '../../../../lib/sound'

type JourneyMapHeaderProps = {
  renderLabel: string
  cameraPreset: string
  reviewEnabled?: boolean
  onReset: () => void
  resetDisabled?: boolean
  onBack?: () => void
}

export default function JourneyMapHeader({ renderLabel, cameraPreset, reviewEnabled = false, onReset, resetDisabled = false, onBack }: JourneyMapHeaderProps) {
    return (
    <header className="journey-v2-map__header">
      <div className="journey-v2-map__identity">
        <span className="journey-v2-map__eyebrow">JOURNEY // MAP GALLERY</span>
        <h1>JOURNEY CITY MAP</h1>
        <p>EXPERIENCE ARCHIVE // EXPLORE THE SIGNALS</p>
      </div>
      <div className="journey-v2-map__header-actions">
        <SoundToggle compact />
        {onBack && <BackControl label="BACK" onBack={onBack} showEscHint dataJourneyV2Back />}
        {reviewEnabled && <span className="journey-v2-map__mode" aria-label={`Current render mode: ${renderLabel}`}>{renderLabel}</span>}
        {reviewEnabled && <span className="journey-v2-map__preset" aria-label={`Camera preset: ${cameraPreset}`}>{cameraPreset}</span>}
        <button type="button" className="journey-v2-map__reset" onClick={() => { playSound('select'); onReset() }} disabled={resetDisabled}>          RESET VIEW
        </button>
      </div>
    </header>
  )
}
