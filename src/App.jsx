import { useEffect, useState } from 'react'
import MathActivity from './activities/math/MathActivity'
import EnglishActivity from './activities/english/EnglishActivity'
import ScienceActivity from './activities/science/ScienceActivity'
import StemActivity from './activities/stem/StemActivity'
import ColoringActivity from './activities/coloring/ColoringActivity'
import SectionTabs from './components/SectionTabs'
import TopBar from './components/TopBar'
import { loadProgress, saveProgress } from './lib/storage'

const sectionComponentMap = {
  math: MathActivity,
  english: EnglishActivity,
  science: ScienceActivity,
  stem: StemActivity,
  coloring: ColoringActivity,
}

function App() {
  const [activeSection, setActiveSection] = useState('math')
  const [progress, setProgress] = useState(() => loadProgress())

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const ActiveSection = sectionComponentMap[activeSection]

  return (
    <main className="app-shell">
      <TopBar eggs={progress.totalEggs} />

      <section className="intro-card">
        <h2>Gamified Learning Hub</h2>
        <p>
          This first commit validates Vite + React + GitHub Pages deployment. Full activities are
          being implemented in modular files per subject.
        </p>
      </section>

      <SectionTabs activeSection={activeSection} onChange={setActiveSection} />
      <ActiveSection progress={progress} setProgress={setProgress} />
    </main>
  )
}

export default App
