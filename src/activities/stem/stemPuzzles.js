export const stemPuzzles = [
  {
    prompt: 'Number pattern: 4, 8, 12, 16, ?',
    choices: ['18', '20', '24'],
    answer: '20',
    explain: 'Each number increases by 4.',
  },
  {
    prompt: 'A robot turns right, right, right. Which way does it face?',
    choices: ['Left', 'Down', 'Up'],
    answer: 'Left',
    explain: 'Three right turns from up ends facing left.',
  },
  {
    prompt: 'Which shape has the most sides?',
    choices: ['Triangle', 'Square', 'Hexagon'],
    answer: 'Hexagon',
    explain: 'A hexagon has 6 sides.',
  },
  {
    prompt: 'Which object is the best insulator?',
    choices: ['Metal spoon', 'Wooden stick', 'Copper wire'],
    answer: 'Wooden stick',
    explain: 'Wood does not conduct heat as quickly as metal.',
  },
  {
    prompt: 'If code says: clap, spin, clap, spin, what comes next?',
    choices: ['clap', 'jump', 'sit'],
    answer: 'clap',
    explain: 'The sequence repeats clap then spin.',
  },
  {
    prompt: 'How many corners does a cube have?',
    choices: ['6', '8', '10'],
    answer: '8',
    explain: 'A cube has 8 vertices (corners).',
  },
]
