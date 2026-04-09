import { useMemo, useState } from 'react'
import { labMissions, scienceFacts } from './scienceFacts'

function ScienceActivity({ progress, awardEggs, updateSection }) {
  const [factIndex, setFactIndex] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [wasCorrect, setWasCorrect] = useState(false)

  const currentFact = useMemo(() => scienceFacts[factIndex], [factIndex])

  const submitAnswer = (value) => {
    if (answered) {
      return
    }

    const correct = value === currentFact.answer
    setAnswered(true)
    setWasCorrect(correct)

    updateSection('science', (stats) => {
      return {
        ...stats,
        attempted: stats.attempted + 1,
        correct: correct ? stats.correct + 1 : stats.correct,
      }
    })

    if (correct) {
      awardEggs(2, 'Science fact check')
    }
  }

  const nextFact = () => {
    setFactIndex((previous) => (previous + 1) % scienceFacts.length)
    setAnswered(false)
    setWasCorrect(false)
  }

  return (
    <section className="activity-card">
      <h2>Science Lab</h2>
      <p>Test facts, think like a scientist, and claim mission eggs for hands-on curiosity.</p>

      <div className="pill-row">
        <span>Correct: {progress.sectionStats.science.correct}</span>
        <span>Attempts: {progress.sectionStats.science.attempted}</span>
      </div>

      <article className="quiz-card">
        <h3>Fact or Fib</h3>
        <p>{currentFact.statement}</p>
        <div className="choice-grid two-column">
          <button
            type="button"
            className="choice-button"
            disabled={answered}
            onClick={() => {
              submitAnswer(true)
            }}
          >
            True
          </button>
          <button
            type="button"
            className="choice-button"
            disabled={answered}
            onClick={() => {
              submitAnswer(false)
            }}
          >
            False
          </button>
        </div>
        {answered ? (
          <p className="feedback-text">
            {wasCorrect ? 'Correct. ' : 'Not quite. '}
            {currentFact.explain}
          </p>
        ) : null}
        <button type="button" className="pill-button" onClick={nextFact}>
          Next Fact
        </button>
      </article>

      <div className="mission-list">
        {labMissions.map((mission) => {
          const claimed = progress.claimedRewards[mission.id] === true

          return (
            <article key={mission.id} className="mission-card">
              <h3>{mission.title}</h3>
              <p>{mission.description}</p>
              <button
                type="button"
                className="pill-button"
                disabled={claimed}
                onClick={() => {
                  awardEggs(mission.reward, mission.title, mission.id)
                }}
              >
                {claimed ? 'Claimed' : `Claim +${mission.reward} eggs`}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ScienceActivity
