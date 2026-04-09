function TopBar({ eggs, bestMathGameScore }) {
  const level = Math.floor(eggs / 25) + 1

  return (
    <header className="top-bar">
      <div>
        <p className="eyebrow">Ages 7-10</p>
        <h1>Eggventure Academy</h1>
      </div>
      <div className="score-badges">
        <span>Eggs: {eggs}</span>
        <span>Level: {level}</span>
        <span>Math Arcade Best: {bestMathGameScore}</span>
      </div>
    </header>
  )
}

export default TopBar
