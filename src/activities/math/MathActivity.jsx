import { useEffect, useRef, useState } from 'react'
import { createMultiplicationQuestion } from './mathQuestions'

const gameBoardSize = 9

function randomCellIndex() {
  return Math.floor(Math.random() * gameBoardSize)
}

function MathActivity({ progress, awardEggs, updateSection, updateProgress }) {
  const [question, setQuestion] = useState(createMultiplicationQuestion)
  const [answer, setAnswer] = useState('')
  const [streak, setStreak] = useState(0)
  const [feedback, setFeedback] = useState('Solve multiplication to earn eggs and unlock play tokens.')
  const [game, setGame] = useState({
    status: 'idle',
    roundId: 0,
    timeLeft: 20,
    score: 0,
    targetCell: randomCellIndex(),
    lastRoundScore: 0,
  })

  const rewardedRoundRef = useRef(0)
  const tokens = progress.sectionStats.math.gameTokens

  const handleAnswerSubmit = (event) => {
    event.preventDefault()

    const parsedAnswer = Number.parseInt(answer, 10)
    const isCorrect = Number.isFinite(parsedAnswer) && parsedAnswer === question.answer

    updateSection('math', (stats) => {
      return {
        ...stats,
        attempted: stats.attempted + 1,
        correct: isCorrect ? stats.correct + 1 : stats.correct,
        gameTokens: isCorrect ? Math.min(stats.gameTokens + 1, 9) : stats.gameTokens,
      }
    })

    if (isCorrect) {
      setStreak((previous) => previous + 1)
      awardEggs(2, 'Math answer')
      setFeedback('Correct answer. You gained eggs and one game token.')
    } else {
      setStreak(0)
      setFeedback(`Nice try. The answer was ${question.answer}.`)
    }

    setQuestion(createMultiplicationQuestion())
    setAnswer('')
  }

  const startArcadeRound = () => {
    if (tokens < 3) {
      setFeedback('Solve at least 3 multiplication questions to unlock one arcade round.')
      return
    }

    if (game.status === 'playing') {
      return
    }

    updateSection('math', (stats) => {
      return {
        ...stats,
        gameTokens: stats.gameTokens - 3,
        gamesPlayed: stats.gamesPlayed + 1,
      }
    })

    setGame((previous) => {
      return {
        ...previous,
        status: 'playing',
        roundId: previous.roundId + 1,
        timeLeft: 20,
        score: 0,
        targetCell: randomCellIndex(),
      }
    })
    setFeedback('Arcade live. Tap the glowing nest as fast as you can.')
  }

  const handleCellTap = (cellIndex) => {
    setGame((previous) => {
      if (previous.status !== 'playing') {
        return previous
      }

      if (cellIndex !== previous.targetCell) {
        return previous
      }

      return {
        ...previous,
        score: previous.score + 1,
        targetCell: randomCellIndex(),
      }
    })
  }

  useEffect(() => {
    if (game.status !== 'playing') {
      return undefined
    }

    const moveTimer = window.setInterval(() => {
      setGame((previous) => {
        if (previous.status !== 'playing') {
          return previous
        }

        return {
          ...previous,
          targetCell: randomCellIndex(),
        }
      })
    }, 820)

    const clockTimer = window.setInterval(() => {
      setGame((previous) => {
        if (previous.status !== 'playing') {
          return previous
        }

        if (previous.timeLeft <= 1) {
          return {
            ...previous,
            status: 'finished',
            timeLeft: 0,
            lastRoundScore: previous.score,
          }
        }

        return {
          ...previous,
          timeLeft: previous.timeLeft - 1,
        }
      })
    }, 1000)

    return () => {
      window.clearInterval(moveTimer)
      window.clearInterval(clockTimer)
    }
  }, [game.status])

  useEffect(() => {
    if (game.status !== 'finished') {
      return
    }

    if (rewardedRoundRef.current === game.roundId) {
      return
    }

    rewardedRoundRef.current = game.roundId

    const roundEggs = Math.max(2, Math.floor(game.lastRoundScore / 3))
    awardEggs(roundEggs, 'Math arcade round')

    updateProgress((previous) => {
      return {
        ...previous,
        bestMathGameScore: Math.max(previous.bestMathGameScore, game.lastRoundScore),
      }
    })

    setFeedback(`Round complete. Score ${game.lastRoundScore}. You earned ${roundEggs} eggs.`)
  }, [awardEggs, game.lastRoundScore, game.roundId, game.status, updateProgress])

  return (
    <section className="activity-card">
      <h2>Math Quest + Arcade</h2>
      <p>Practice multiplication facts from 2 to 12, then spend tokens to play a quick tap game.</p>

      <div className="pill-row">
        <span>Streak: {streak}</span>
        <span>Tokens: {tokens}</span>
        <span>Correct: {progress.sectionStats.math.correct}</span>
      </div>

      <form className="activity-form" onSubmit={handleAnswerSubmit}>
        <label htmlFor="math-answer">
          {question.left} x {question.right} =
        </label>
        <input
          id="math-answer"
          inputMode="numeric"
          pattern="[0-9]*"
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value)
          }}
          placeholder="Type answer"
        />
        <button type="submit" className="pill-button">
          Check
        </button>
      </form>

      <section className="mini-game-shell">
        <div className="mini-game-header">
          <h3>Egg Blaster Arcade</h3>
          <button type="button" className="pill-button" onClick={startArcadeRound}>
            Play Round (3 tokens)
          </button>
        </div>
        <p>Time left: {game.timeLeft}s | Score: {game.score}</p>
        <div className="arcade-grid" role="group" aria-label="Tap game board">
          {Array.from({ length: gameBoardSize }).map((_, index) => {
            const isTarget = game.status === 'playing' && index === game.targetCell

            return (
              <button
                key={`math-cell-${index}`}
                type="button"
                className={isTarget ? 'arcade-cell target' : 'arcade-cell'}
                onClick={() => {
                  handleCellTap(index)
                }}
                aria-label={`Arcade cell ${index + 1}`}
              >
                {isTarget ? 'EGG' : ''}
              </button>
            )
          })}
        </div>
      </section>

      <p className="feedback-text">{feedback}</p>
    </section>
  )
}

export default MathActivity
