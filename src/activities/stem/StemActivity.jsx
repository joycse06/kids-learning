import { useMemo, useState } from 'react'
import { stemPuzzles } from './stemPuzzles'

function StemActivity({ progress, awardEggs, updateSection }) {
  const [puzzleIndex, setPuzzleIndex] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [message, setMessage] = useState('Choose your answer.')

  const puzzle = useMemo(() => stemPuzzles[puzzleIndex], [puzzleIndex])

  const answerPuzzle = (choice) => {
    if (answered) {
      return
    }

    const correct = choice === puzzle.answer

    updateSection('stem', (stats) => {
      return {
        ...stats,
        attempted: stats.attempted + 1,
        correct: correct ? stats.correct + 1 : stats.correct,
      }
    })

    if (correct) {
      awardEggs(3, 'STEM puzzle')
      setMessage(`Great logic. ${puzzle.explain}`)
    } else {
      setMessage(`Keep trying. ${puzzle.explain}`)
    }

    setAnswered(true)
  }

  const nextPuzzle = () => {
    setPuzzleIndex((previous) => (previous + 1) % stemPuzzles.length)
    setAnswered(false)
    setMessage('Choose your answer.')
  }

  return (
    <section className="activity-card">
      <h2>STEM Builders</h2>
      <p>Grow problem-solving skills with patterns, logic, coding ideas, and engineering clues.</p>

      <div className="pill-row">
        <span>Correct: {progress.sectionStats.stem.correct}</span>
        <span>Attempts: {progress.sectionStats.stem.attempted}</span>
      </div>

      <article className="quiz-card">
        <h3>{puzzle.prompt}</h3>
        <div className="choice-grid">
          {puzzle.choices.map((choice) => (
            <button
              key={choice}
              type="button"
              className="choice-button"
              disabled={answered}
              onClick={() => {
                answerPuzzle(choice)
              }}
            >
              {choice}
            </button>
          ))}
        </div>
        <p className="feedback-text">{message}</p>
        <button type="button" className="pill-button" onClick={nextPuzzle}>
          Next Puzzle
        </button>
      </article>
    </section>
  )
}

export default StemActivity
