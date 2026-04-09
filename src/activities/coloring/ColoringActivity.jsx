import { useMemo, useState } from 'react'
import { colorPalette, colorScenes } from './colorScenes'

function buildInitialSceneState(scene) {
  return scene.shapes.reduce((accumulator, shape) => {
    return {
      ...accumulator,
      [shape.id]: {
        fill: shape.fill,
        painted: false,
      },
    }
  }, {})
}

function renderShape(shape, shapeState, onPaint) {
  const sharedProps = {
    key: shape.id,
    fill: shapeState.fill,
    stroke: '#14532d',
    strokeWidth: 2,
    onClick: () => {
      onPaint(shape.id)
    },
    style: { cursor: 'pointer' },
  }

  if (shape.kind === 'rect') {
    return <rect {...sharedProps} x={shape.x} y={shape.y} width={shape.width} height={shape.height} />
  }

  if (shape.kind === 'circle') {
    return <circle {...sharedProps} cx={shape.cx} cy={shape.cy} r={shape.r} />
  }

  return <polygon {...sharedProps} points={shape.points} />
}

function ColoringActivity({ progress, awardEggs, updateSection }) {
  const [sceneIndex, setSceneIndex] = useState(0)
  const [selectedColor, setSelectedColor] = useState(colorPalette[0].value)
  const [sceneState, setSceneState] = useState(() => buildInitialSceneState(colorScenes[0]))

  const activeScene = useMemo(() => colorScenes[sceneIndex], [sceneIndex])
  const rewardKey = `coloring-${activeScene.id}`

  const paintedCount = activeScene.shapes.reduce((count, shape) => {
    return sceneState[shape.id] && sceneState[shape.id].painted ? count + 1 : count
  }, 0)
  const completed = paintedCount === activeScene.shapes.length
  const alreadyClaimed = progress.claimedRewards[rewardKey] === true

  const switchScene = (index) => {
    setSceneIndex(index)
    setSceneState(buildInitialSceneState(colorScenes[index]))
  }

  const paintShape = (shapeId) => {
    setSceneState((previous) => {
      const current = previous[shapeId]
      const nextState = {
        ...previous,
        [shapeId]: {
          fill: selectedColor,
          painted: true,
        },
      }

      const countAfterPaint = activeScene.shapes.reduce((count, shape) => {
        return nextState[shape.id] && nextState[shape.id].painted ? count + 1 : count
      }, 0)
      const isComplete = countAfterPaint === activeScene.shapes.length

      if (isComplete && alreadyClaimed === false) {
        const granted = awardEggs(activeScene.reward, `${activeScene.title} complete`, rewardKey)
        if (granted) {
          updateSection('coloring', (stats) => {
            return {
              ...stats,
              completedDesigns: stats.completedDesigns + 1,
            }
          })
        }
      }

      if (current && current.fill === selectedColor && current.painted) {
        return previous
      }

      return nextState
    })
  }

  return (
    <section className="activity-card">
      <h2>Coloring Corner</h2>
      <p>Choose colors, tap each shape, and finish scenes to earn bonus eggs.</p>

      <div className="pill-row">
        <span>Finished scenes: {progress.sectionStats.coloring.completedDesigns}</span>
        <span>
          Painted: {paintedCount}/{activeScene.shapes.length}
        </span>
      </div>

      <div className="scene-switch">
        {colorScenes.map((scene, index) => (
          <button
            key={scene.id}
            type="button"
            className={sceneIndex === index ? 'pill-button active' : 'pill-button'}
            onClick={() => {
              switchScene(index)
            }}
          >
            {scene.title}
          </button>
        ))}
      </div>

      <div className="palette-row" role="group" aria-label="Color palette">
        {colorPalette.map((color) => {
          const selected = selectedColor === color.value
          return (
            <button
              key={color.value}
              type="button"
              className={selected ? 'color-chip selected' : 'color-chip'}
              style={{ backgroundColor: color.value }}
              aria-label={color.name}
              onClick={() => {
                setSelectedColor(color.value)
              }}
            />
          )
        })}
      </div>

      <div className="color-canvas-wrap">
        <svg
          className="color-canvas"
          viewBox="0 0 320 220"
          role="img"
          aria-label={`${activeScene.title} coloring scene`}
        >
          {activeScene.shapes.map((shape) => renderShape(shape, sceneState[shape.id], paintShape))}
        </svg>
      </div>

      {completed ? (
        <p className="feedback-text">
          Scene complete. {alreadyClaimed ? 'Reward already claimed.' : `You can claim ${activeScene.reward} eggs.`}
        </p>
      ) : (
        <p className="feedback-text">Tip: tap every shape at least once to complete the scene.</p>
      )}
    </section>
  )
}

export default ColoringActivity
