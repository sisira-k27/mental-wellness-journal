import React from 'react'

function formatLabel(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
}

export default function Calendar({ entries = {}, selectedDate, onSelectDate }) {
  const days = []
  for (let i = 0; i < 30; i++) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    days.push(key)
  }

  return (
    <div className="calendar">
      <h4>Recent days</h4>
      <ul>
        {days.map((day) => (
          <li key={day} className={day === selectedDate ? 'selected' : ''}>
            <button onClick={() => onSelectDate(day)}>
              <div className="date-label">{formatLabel(day)}</div>
              <div className="mood-dot">{entries[day]?.mood ? entries[day].mood[0] : '—'}</div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
