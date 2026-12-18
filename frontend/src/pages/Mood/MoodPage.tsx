import { useEffect, useState } from 'react'
import { PrimaryButton } from '../../components/common/Buttons'
import { PageHeader } from '../../components/common/PageHeader'
import { MoodSelector } from '../../components/mood/MoodSelector'
import { MOOD_NOTE_MAX_LENGTH } from '../../config/appConfig'
import { useMoodSelection } from '../../hooks/useMoodSelection'
import { createMoodEntry, describeMoodRecord, getMoodEntries, getTodayMoodRecord } from '../../services/dataService'
import type { MoodRecord } from '../../types'

const dateFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

function formatRecordTime(record: MoodRecord) {
  const timestamp = Date.parse(record.createdAt)
  if (Number.isNaN(timestamp)) return record.date
  return dateFormatter.format(new Date(timestamp))
}

export function MoodPage() {
  const [records, setRecords] = useState<MoodRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const moodSelection = useMoodSelection()
  const { setSelection } = moodSelection
  const [note, setNote] = useState('')
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    getMoodEntries()
      .then(savedRecords => {
        if (!active) return
        setRecords(savedRecords)
        const savedToday = getTodayMoodRecord(savedRecords)
        if (savedToday) {
          setSelection(savedToday.primaryEmotionId, savedToday.secondaryFeelingId)
          setNote(savedToday.note ?? '')
        }
      })
      .catch(loadError => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load mood history.')
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => { active = false }
  }, [setSelection])

  const todayRecord = getTodayMoodRecord(records)
  const savedToday = Boolean(todayRecord)

  const checkIn = async () => {
    const { primaryEmotionId, secondaryFeelingId } = moodSelection
    if (!primaryEmotionId || !secondaryFeelingId || !moodSelection.selection) {
      setError('Please choose a primary emotion and one feeling before saving.')
      return
    }

    setIsSaving(true)
    setError(null)
    try {
      const result = await createMoodEntry({ primaryEmotionId, secondaryFeelingId, note })
      setRecords(result.records)
      setSelection(result.record.primaryEmotionId, result.record.secondaryFeelingId)
      setNotice(result.updated ? 'Your check-in for today has been updated.' : 'Your check-in has been saved.')
      setError(
        result.growthError ? `Check-in saved, but growth could not be updated: ${result.growthError}` : null,
      )
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save your check-in right now.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      <PageHeader eyebrow="Check in" title="Mood tracker" description="Notice what you feel without needing to judge it." />
      <section className="rounded-[2rem] border border-soft-peach/70 bg-[linear-gradient(135deg,#F2D8C8_0%,#F7F5EB_100%)] p-5 sm:p-8">
        <h2 className="font-serif text-2xl font-semibold text-dark-text">How are you feeling today?</h2>
        <p className="mt-2 text-sm text-dark-text/70">There is no right answer. Choose an emotion, then the feeling that fits best.</p>
        <div className="mt-6">
          <MoodSelector
            primaryEmotionId={moodSelection.primaryEmotionId}
            secondaryFeelingId={moodSelection.secondaryFeelingId}
            onSelectPrimary={moodSelection.selectPrimary}
            onSelectSecondary={moodSelection.selectSecondary}
            idPrefix="mood-page"
          />
        </div>
        <div className="mt-6">
          <label htmlFor="mood-page-note" className="block text-sm font-medium text-dark-text">
            Add a personal note <span className="font-normal text-muted-text">(optional)</span>
          </label>
          <textarea
            id="mood-page-note"
            rows={2}
            maxLength={MOOD_NOTE_MAX_LENGTH}
            value={note}
            onChange={event => setNote(event.target.value)}
            placeholder="What is on your mind?"
            className="mt-2 w-full resize-y rounded-2xl border border-forest-green/15 bg-white/80 p-3 text-sm text-dark-text placeholder:text-muted-text/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <PrimaryButton type="button" onClick={() => void checkIn()} disabled={!moodSelection.isComplete || isLoading || isSaving || savedToday}>
            {isSaving ? 'Saving…' : savedToday ? 'Checked in' : 'Save check-in'}
          </PrimaryButton>
          <p aria-live="polite" className="text-sm text-dark-text/70">
            {notice ?? (savedToday
              ? 'Your check-in is saved for today.'
              : 'You can check in once a day, whenever it feels right.')}
          </p>
        </div>
        {error && <p role="alert" className="mt-4 text-sm text-forest-green">{error}</p>}
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">Your check-ins</p>
            <h2 className="mt-2 font-serif text-xl font-semibold text-dark-text">Mood history</h2>
          </div>
          {records.length > 0 && (
            <span className="text-xs text-muted-text">
              {records.length} {records.length === 1 ? 'check-in' : 'check-ins'}
            </span>
          )}
        </div>
        {isLoading ? (
          <p role="status" className="rounded-2xl bg-white px-5 py-8 text-center text-sm text-muted-text">Loading your check-ins…</p>
        ) : records.length > 0 ? (
          <div className="space-y-2">
            {records.map(record => {
              const display = describeMoodRecord(record)
              return (
                <article
                  key={record.id}
                  className="flex items-start gap-3 rounded-2xl border border-leaf-green/10 bg-white px-4 py-3.5 shadow-[0_8px_22px_rgba(52,72,60,0.035)] sm:px-5"
                >
                  <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-pale-mint text-lg">
                    {display.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-semibold text-dark-text">
                      <span>{display.title}</span>
                      {display.feeling && <span className="font-normal text-muted-text">· {display.feeling}</span>}
                      {display.isLegacy && (
                        <span className="rounded-full bg-warm-ivory px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-text">
                          Older entry
                        </span>
                      )}
                    </p>
                    {record.note && (
                      <p className="mt-1.5 whitespace-pre-wrap text-sm leading-6 text-dark-text/75">{record.note}</p>
                    )}
                    <time className="mt-1 block text-xs text-muted-text" dateTime={record.createdAt}>
                      {formatRecordTime(record)}
                    </time>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-leaf-green/20 bg-white px-5 py-8 text-center text-sm text-muted-text">
            Your mood check-ins will appear here.
          </p>
        )}
      </section>

      <p className="mt-6 text-sm text-muted-text">Your feelings can change, and your growth does not depend on having a particular kind of day.</p>
    </>
  )
}
