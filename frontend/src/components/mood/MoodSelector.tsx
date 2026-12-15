import {
  getPrimaryEmotion,
  getSecondaryFeelingsForPrimary,
  PRIMARY_EMOTIONS,
  type PrimaryEmotionId,
  type SecondaryFeelingId,
} from '../../config/moodConfig'

interface MoodSelectorProps {
  primaryEmotionId: PrimaryEmotionId | null
  secondaryFeelingId: SecondaryFeelingId | null
  onSelectPrimary: (id: PrimaryEmotionId) => void
  onSelectSecondary: (id: SecondaryFeelingId) => void
  disabled?: boolean
  idPrefix?: string
}

export function MoodSelector({
  primaryEmotionId,
  secondaryFeelingId,
  onSelectPrimary,
  onSelectSecondary,
  disabled = false,
  idPrefix = 'mood',
}: MoodSelectorProps) {
  const primary = getPrimaryEmotion(primaryEmotionId)
  const feelings = getSecondaryFeelingsForPrimary(primaryEmotionId)
  const primaryHeadingId = `${idPrefix}-primary-heading`
  const feelingHeadingId = `${idPrefix}-feeling-heading`

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-forest-green text-[11px] font-bold text-white">1</span>
          <p id={primaryHeadingId} className="text-sm font-semibold text-dark-text">Choose the emotion closest to how you feel</p>
        </div>
        <div role="group" aria-labelledby={primaryHeadingId} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {PRIMARY_EMOTIONS.map(emotion => {
            const selected = primaryEmotionId === emotion.id
            return (
              <button
                key={emotion.id}
                type="button"
                data-mood-primary={emotion.id}
                aria-pressed={selected}
                disabled={disabled}
                onClick={() => onSelectPrimary(emotion.id)}
                className={`flex min-h-14 items-center justify-center gap-2 rounded-2xl border px-3 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40 disabled:cursor-not-allowed ${selected ? 'border-forest-green bg-forest-green text-white shadow-[0_8px_18px_rgba(52,72,60,0.12)]' : 'border-forest-green/10 bg-white/80 text-dark-text hover:border-soft-sage hover:bg-mint/70 disabled:opacity-60 disabled:hover:border-forest-green/10 disabled:hover:bg-white/80'}`}
              >
                <span aria-hidden="true" className="text-lg leading-none">{emotion.emoji}</span>
                <span>{emotion.name}</span>
              </button>
            )
          })}
        </div>
      </div>

      {primary && (
        <div aria-live="polite">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-forest-green text-[11px] font-bold text-white">2</span>
            <p id={feelingHeadingId} className="text-sm font-semibold text-dark-text">
              Which feeling fits your {primary.name.toLowerCase()} best?
            </p>
          </div>
          <div role="group" aria-labelledby={feelingHeadingId} className="mt-3 flex flex-wrap gap-2">
            {feelings.map(feeling => {
              const selected = secondaryFeelingId === feeling.id
              return (
                <button
                  key={feeling.id}
                  type="button"
                  data-mood-feeling={feeling.id}
                  aria-pressed={selected}
                  disabled={disabled}
                  onClick={() => onSelectSecondary(feeling.id)}
                  className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40 disabled:cursor-not-allowed ${selected ? 'border-forest-green bg-forest-green text-white shadow-[0_8px_18px_rgba(52,72,60,0.12)]' : 'border-forest-green/10 bg-warm-ivory/80 text-dark-text/80 hover:border-soft-sage hover:bg-mint/70 disabled:opacity-60 disabled:hover:border-forest-green/10 disabled:hover:bg-warm-ivory/80'}`}
                >
                  {feeling.label}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
