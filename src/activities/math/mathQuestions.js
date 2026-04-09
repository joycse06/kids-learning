const factorPool = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

function randomFromPool() {
  const index = Math.floor(Math.random() * factorPool.length)
  return factorPool[index]
}

export function createMultiplicationQuestion() {
  const left = randomFromPool()
  const right = randomFromPool()

  return {
    left,
    right,
    answer: left * right,
  }
}
