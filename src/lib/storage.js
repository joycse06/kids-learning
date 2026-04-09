const STORAGE_KEY = 'eggventure-academy-progress-v1'

const defaultProgress = {
  totalEggs: 0,
  bestGameScore: 0,
}

export function loadProgress() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === null) {
      return defaultProgress
    }

    return {
      ...defaultProgress,
      ...JSON.parse(stored),
    }
  } catch {
    return defaultProgress
  }
}

export function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}
