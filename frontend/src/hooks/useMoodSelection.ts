import { useCallback, useState } from 'react'
import {
  resolveMoodSelection,
  type PrimaryEmotionId,
  type SecondaryFeelingId,
} from '../config/moodConfig'

interface MoodSelectionInitial {
  primaryEmotionId?: PrimaryEmotionId | null
  secondaryFeelingId?: SecondaryFeelingId | null
}

export function useMoodSelection(initial: MoodSelectionInitial = {}) {
  const [primaryEmotionId, setPrimaryEmotionId] = useState<PrimaryEmotionId | null>(
    initial.primaryEmotionId ?? null,
  )
  const [secondaryFeelingId, setSecondaryFeelingId] = useState<SecondaryFeelingId | null>(
    initial.secondaryFeelingId ?? null,
  )

  const selectPrimary = (id: PrimaryEmotionId) => {
    if (id === primaryEmotionId) return
    setPrimaryEmotionId(id)
    setSecondaryFeelingId(null)
  }

  const selectSecondary = (id: SecondaryFeelingId) => {
    setSecondaryFeelingId(id)
  }

  const setSelection = useCallback((
    primaryId: PrimaryEmotionId | null,
    secondaryId: SecondaryFeelingId | null,
  ) => {
    setPrimaryEmotionId(primaryId)
    setSecondaryFeelingId(secondaryId)
  }, [])

  const selection = resolveMoodSelection(primaryEmotionId, secondaryFeelingId)

  return {
    primaryEmotionId,
    secondaryFeelingId,
    selectPrimary,
    selectSecondary,
    setSelection,
    selection,
    isComplete: Boolean(selection),
  }
}
