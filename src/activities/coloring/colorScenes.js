export const colorPalette = [
  { name: 'Sky', value: '#93c5fd' },
  { name: 'Leaf', value: '#4ade80' },
  { name: 'Sun', value: '#facc15' },
  { name: 'Candy', value: '#fb7185' },
  { name: 'Purple', value: '#c084fc' },
  { name: 'Ocean', value: '#38bdf8' },
  { name: 'Tangerine', value: '#fb923c' },
  { name: 'Cloud', value: '#f8fafc' },
]

export const colorScenes = [
  {
    id: 'garden-scene',
    title: 'Sunny Garden',
    reward: 10,
    shapes: [
      { id: 'sky', kind: 'rect', x: 0, y: 0, width: 320, height: 120, fill: '#dbeafe' },
      { id: 'grass', kind: 'rect', x: 0, y: 120, width: 320, height: 100, fill: '#bbf7d0' },
      { id: 'sun', kind: 'circle', cx: 270, cy: 46, r: 28, fill: '#fde68a' },
      { id: 'house-body', kind: 'rect', x: 86, y: 100, width: 88, height: 80, fill: '#fbcfe8' },
      {
        id: 'house-roof',
        kind: 'polygon',
        points: '80,100 132,56 184,100',
        fill: '#fdba74',
      },
      { id: 'door', kind: 'rect', x: 118, y: 132, width: 24, height: 48, fill: '#a78bfa' },
      { id: 'tree-trunk', kind: 'rect', x: 222, y: 124, width: 18, height: 56, fill: '#d6a86c' },
      { id: 'tree-top', kind: 'circle', cx: 231, cy: 104, r: 34, fill: '#86efac' },
      { id: 'flower-left', kind: 'circle', cx: 48, cy: 170, r: 16, fill: '#f9a8d4' },
      { id: 'flower-right', kind: 'circle', cx: 72, cy: 170, r: 16, fill: '#f9a8d4' },
    ],
  },
  {
    id: 'space-scene',
    title: 'Rocket Park',
    reward: 10,
    shapes: [
      { id: 'night-sky', kind: 'rect', x: 0, y: 0, width: 320, height: 120, fill: '#bfdbfe' },
      { id: 'ground', kind: 'rect', x: 0, y: 120, width: 320, height: 100, fill: '#99f6e4' },
      { id: 'planet', kind: 'circle', cx: 264, cy: 44, r: 24, fill: '#a7f3d0' },
      { id: 'rocket-body', kind: 'rect', x: 132, y: 80, width: 52, height: 92, fill: '#fed7aa' },
      {
        id: 'rocket-top',
        kind: 'polygon',
        points: '132,80 158,38 184,80',
        fill: '#fda4af',
      },
      { id: 'rocket-window', kind: 'circle', cx: 158, cy: 112, r: 12, fill: '#bae6fd' },
      {
        id: 'left-fin',
        kind: 'polygon',
        points: '132,152 114,170 132,170',
        fill: '#fcd34d',
      },
      {
        id: 'right-fin',
        kind: 'polygon',
        points: '184,152 202,170 184,170',
        fill: '#fcd34d',
      },
      { id: 'star-left', kind: 'circle', cx: 60, cy: 48, r: 10, fill: '#fde68a' },
      { id: 'star-right', kind: 'circle', cx: 98, cy: 70, r: 10, fill: '#fde68a' },
    ],
  },
]
