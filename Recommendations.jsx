import React from 'react'

const QUOTES = {
  positive: [
    'Keep going — small steps every day add up.',
    'You are doing better than you think.',
  ],
  neutral: ["Today was okay. Tomorrow's a fresh start.", 'Notice one small win each day.'],
  negative: ['It’s okay to ask for help. You don’t have to do this alone.', 'Breathe. Small steps. Reach out.'],
}

const THERAPISTS = [
  { name: 'Dr. Ana Smith', specialty: 'Anxiety, CBT', rating: 4.8 },
  { name: 'Sam Lee, LPC', specialty: 'Depression, Couples', rating: 4.6 },
  { name: 'Maya Patel, LCSW', specialty: 'Stress, Trauma', rating: 4.7 },
]

function sentimentFromData(weeklyData) {
  const map = { joyful: 2, happy: 1, calm: 0, sad: -1, overwhelmed: -2 }
  let score = 0
  let count = 0
  weeklyData.forEach((d) => {
    if (d.entry) {
      score += map[d.entry] || 0
      count++
    }
  })
  if (count === 0) return 'neutral'
  const avg = score / count
  if (avg >= 1) return 'positive'
  if (avg <= -1) return 'negative'
  return 'neutral'
}

export default function Recommendations({ weeklyData = [] }) {
  const sentiment = sentimentFromData(weeklyData)
  const quotes = QUOTES[sentiment]

  return (
    <div className="recommendations">
      <h4>Insights & suggestions</h4>
      <div className="quotes">
        <strong>Motivational quote</strong>
        <p>{quotes[Math.floor(Math.random() * quotes.length)]}</p>
      </div>

      <div className="therapists">
        <strong>Recommended therapists</strong>
        <ul>
          {THERAPISTS.map((t) => (
            <li key={t.name}>
              <div className="therapist-name">{t.name}</div>
              <div className="therapist-meta">{t.specialty} — {t.rating}★</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
