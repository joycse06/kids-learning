const STORAGE_KEY = 'eggventure-academy-progress-v2'

const baseSectionStats = {
  math: {
    attempted: 0,
    correct: 0,
    gameTokens: 0,
    gamesPlayed: 0,
  },
  english: {
    attempted: 0,
    correct: 0,
  },
  science: {
    attempted: 0,
    correct: 0,
  },
  stem: {
    attempted: 0,
    correct: 0,
  },
  coloring: {
    completedDesigns: 0,
  },
}

export function createDefaultProgress() {
  return {
    totalEggs: 0,
    bestMathGameScore: 0,
    sectionStats: structuredClone(baseSectionStats),
    claimedRewards: {},
  }
}

export function normalizeProgress(progress) {
  const fallback = createDefaultProgress()
  const safeProgress = progress && typeof progress === 'object' ? progress : {}
  const safeSections =
    safeProgress.sectionStats && typeof safeProgress.sectionStats === 'object'
      ? safeProgress.sectionStats
      : {}

  return {
    totalEggs:
      typeof safeProgress.totalEggs === 'number' && Number.isFinite(safeProgress.totalEggs)
        ? safeProgress.totalEggs
        : fallback.totalEggs,
    bestMathGameScore:
      typeof safeProgress.bestMathGameScore === 'number' &&
      Number.isFinite(safeProgress.bestMathGameScore)
        ? safeProgress.bestMathGameScore
        : fallback.bestMathGameScore,
    sectionStats: {
      math: { ...fallback.sectionStats.math, ...safeSections.math },
      english: { ...fallback.sectionStats.english, ...safeSections.english },
      science: { ...fallback.sectionStats.science, ...safeSections.science },
      stem: { ...fallback.sectionStats.stem, ...safeSections.stem },
      coloring: { ...fallback.sectionStats.coloring, ...safeSections.coloring },
    },
    claimedRewards:
      safeProgress.claimedRewards && typeof safeProgress.claimedRewards === 'object'
        ? safeProgress.claimedRewards
        : fallback.claimedRewards,
  }
}

export function loadProgress() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === null) {
      return createDefaultProgress()
    }

    const parsed = JSON.parse(stored)
    return normalizeProgress(parsed)
  } catch {
    return createDefaultProgress()
  }
}

export function saveProgress(progress) {
  const safeProgress = normalizeProgress(progress)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(safeProgress))
}
