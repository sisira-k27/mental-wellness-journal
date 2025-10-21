import React from 'react'

const MOOD_ORDER = ['overwhelmed', 'sad', 'calm', 'happy', 'joyful']

export default function MoodChart({ weeklyData = [] }) {
  // map moods to numeric values 0..4
  const points = weeklyData.map((d, i) => {
    const v = d.entry ? MOOD_ORDER.indexOf(d.entry) : null
    return { x: i, y: v }
  })

  const height = 120
  const width = 420
  const gap = width / Math.max(weeklyData.length - 1, 1)

  const path = points
    .map((p, i) => {
      if (p.y === null) return null
      const x = i * gap
      const y = height - (p.y / (MOOD_ORDER.length - 1)) * height
      return `${i === 0 ? 'M' : 'L'} ${x},${y}`
    })
    .filter(Boolean)
    .join(' ')

  return (
    <div className="mood-chart">
      <h4>Weekly mood overview</h4>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="140">
        {path && <path d={path} fill="none" stroke="#4D96FF" strokeWidth="3" strokeLinecap="round" />}
        {points.map((p, i) => {
          if (p.y === null) return null
          const x = i * gap
          const y = height - (p.y / (MOOD_ORDER.length - 1)) * height
          return <circle key={i} cx={x} cy={y} r={5} fill="#114B5F" />
        })}
      </svg>
    </div>
  )
}
