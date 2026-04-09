const questDefinitions = [
  {
    id: 'math-rookie',
    title: 'Math Rookie',
    description: 'Solve 8 multiplication questions.',
    reward: 15,
  },
  {
    id: 'word-wizard',
    title: 'Word Wizard',
    description: 'Answer 6 English questions correctly.',
    reward: 15,
  },
  {
    id: 'science-stem-team',
    title: 'Science + STEM Team',
    description: 'Get 10 correct answers across Science and STEM.',
    reward: 18,
  },
  {
    id: 'color-artist',
    title: 'Color Artist',
    description: 'Finish 1 coloring scene.',
    reward: 12,
  },
]

function getQuestProgress(questId, progress) {
  if (questId === 'math-rookie') {
    return {
      current: progress.sectionStats.math.correct,
      target: 8,
    }
  }

  if (questId === 'word-wizard') {
    return {
      current: progress.sectionStats.english.correct,
      target: 6,
    }
  }

  if (questId === 'science-stem-team') {
    return {
      current: progress.sectionStats.science.correct + progress.sectionStats.stem.correct,
      target: 10,
    }
  }

  return {
    current: progress.sectionStats.coloring.completedDesigns,
    target: 1,
  }
}

function QuestBoard({ progress, awardEggs }) {
  return (
    <section className="quest-board">
      <h2>Daily Egg Quests</h2>
      <div className="quest-grid">
        {questDefinitions.map((quest) => {
          const progressInfo = getQuestProgress(quest.id, progress)
          const claimed = progress.claimedRewards[`quest-${quest.id}`] === true
          const completed = progressInfo.current >= progressInfo.target
          const progressPercent = Math.min(100, (progressInfo.current / progressInfo.target) * 100)

          return (
            <article className="quest-card" key={quest.id}>
              <h3>{quest.title}</h3>
              <p>{quest.description}</p>
              <p className="quest-progress-label">
                Progress: {Math.min(progressInfo.current, progressInfo.target)} / {progressInfo.target}
              </p>
              <div className="quest-progress-track">
                <div className="quest-progress-fill" style={{ width: `${progressPercent}%` }} />
              </div>
              <button
                type="button"
                className="pill-button"
                disabled={completed === false || claimed === true}
                onClick={() => {
                  awardEggs(quest.reward, `${quest.title} quest`, `quest-${quest.id}`)
                }}
              >
                {claimed ? 'Claimed' : `Claim +${quest.reward} eggs`}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default QuestBoard
