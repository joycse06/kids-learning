import { useEffect, useMemo, useState } from 'react'
import MathActivity from './activities/math/MathActivity'
import EnglishActivity from './activities/english/EnglishActivity'
import ScienceActivity from './activities/science/ScienceActivity'
import StemActivity from './activities/stem/StemActivity'
import ColoringActivity from './activities/coloring/ColoringActivity'
import QuestBoard from './components/QuestBoard'
import SectionTabs from './components/SectionTabs'
import TopBar from './components/TopBar'
import { loadProgress, normalizeProgress, saveProgress } from './lib/storage'

const sectionComponentMap = {
  math: MathActivity,
  english: EnglishActivity,
  science: ScienceActivity,
  stem: StemActivity,
  coloring: ColoringActivity,
}

function App() {
  const [activeSection, setActiveSection] = useState('math')
  const [progress, setProgress] = useState(loadProgress)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  useEffect(() => {
    if (toastMessage === '') {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      setToastMessage('')
    }, 1900)

    return () => {
      window.clearTimeout(timerId)
    }
  }, [toastMessage])

  const ActiveSection = useMemo(() => sectionComponentMap[activeSection], [activeSection])

  const updateProgress = (updater) => {
    setProgress((previous) => {
      const safePrevious = normalizeProgress(previous)
      const updated = updater(safePrevious)
      return normalizeProgress(updated)
    })
  }

  const updateSection = (sectionId, sectionUpdater) => {
    updateProgress((previous) => {
      const currentSection = previous.sectionStats[sectionId]
      const nextSection = sectionUpdater(currentSection)

      return {
        ...previous,
        sectionStats: {
          ...previous.sectionStats,
          [sectionId]: nextSection,
        },
      }
    })
  }

  const awardEggs = (amount, reason, rewardKey = '') => {
    let granted = false

    updateProgress((previous) => {
      const alreadyClaimed = rewardKey !== '' && previous.claimedRewards[rewardKey] === true
      if (alreadyClaimed) {
        return previous
      }

      if (amount <= 0) {
        return previous
      }

      granted = true

      const nextClaimedRewards =
        rewardKey !== ''
          ? { ...previous.claimedRewards, [rewardKey]: true }
          : previous.claimedRewards

      return {
        ...previous,
        totalEggs: previous.totalEggs + amount,
        claimedRewards: nextClaimedRewards,
      }
    })

    if (granted) {
      setToastMessage(`+${amount} eggs: ${reason}`)
    }

    return granted
  }

  return (
    <main className="app-shell">
      <TopBar eggs={progress.totalEggs} bestMathGameScore={progress.bestMathGameScore} />

      <section className="intro-card">
        <h2>Learning Through Play</h2>
        <p>
          Build confidence through short, age-appropriate challenges for ages 7-10. Earn eggs in
          each subject and unlock extra play rounds by solving questions.
        </p>
      </section>

      <QuestBoard progress={progress} awardEggs={awardEggs} />
      <SectionTabs activeSection={activeSection} onChange={setActiveSection} />

      <ActiveSection
        progress={progress}
        awardEggs={awardEggs}
        updateSection={updateSection}
        updateProgress={updateProgress}
      />

      {toastMessage !== '' ? (
        <div className="reward-toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      ) : null}
    </main>
  )
}

export default App
