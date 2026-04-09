import { useMemo, useState } from 'react'
import { englishQuestions } from './englishQuestions'

function EnglishActivity({ progress, awardEggs, updateSection }) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedChoice, setSelectedChoice] = useState('')
  const [answered, setAnswered] = useState(false)
  const [streak, setStreak] = useState(0)

  const question = useMemo(() => englishQuestions[questionIndex], [questionIndex])

  const handleChoice = (choice) => {
    if (answered) {
      return
    }

    const isCorrect = choice === question.answer
    setSelectedChoice(choice)
    setAnswered(true)

    updateSection('english', (stats) => {
      return {
        ...stats,
        attempted: stats.attempted + 1,
        correct: isCorrect ? stats.correct + 1 : stats.correct,
      }
    })

    if (isCorrect) {
      setStreak((previous) => previous + 1)
      awardEggs(3, 'English challenge')
    } else {
      setStreak(0)
    }
  }

  const moveToNext = () => {
    setQuestionIndex((previous) => (previous + 1) % englishQuestions.length)
    setSelectedChoice('')
    setAnswered(false)
  }

  return (
    <section className="activity-card">
      <h2>English Adventure</h2>
      <p>Build vocabulary, grammar, and reading skills with quick choices and instant feedback.</p>

      <div className="pill-row">
        <span>Streak: {streak}</span>
        <span>Correct: {progress.sectionStats.english.correct}</span>
        <span>Attempts: {progress.sectionStats.english.attempted}</span>
      </div>

      <article className="quiz-card">
        <h3>{question.prompt}</h3>
        <div className="choice-grid">
          {question.choices.map((choice) => {
            const isSelected = selectedChoice === choice
            const isAnswer = choice === question.answer
            const classNames = ['choice-button']

            if (answered && isAnswer) {
              classNames.push('correct')
            }

            if (answered && isSelected && isAnswer === false) {
              classNames.push('incorrect')
            }

            return (
              <button
                key={choice}
                type="button"
                className={classNames.join(' ')}
                disabled={answered}
                onClick={() => {
                  handleChoice(choice)
                }}
              >
                {choice}
              </button>
            )
          })}
        </div>
        {answered ? <p className="feedback-text">{question.explain}</p> : null}
        <button type="button" className="pill-button" onClick={moveToNext}>
          Next Challenge
        </button>
      </article>
    </section>
  )
}

export default EnglishActivity
