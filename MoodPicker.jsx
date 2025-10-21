import React, { useState } from 'react'

const MOODS = [
  { key: 'joyful', label: 'Joyful', color: '#FFD166' },
  { key: 'happy', label: 'Happy', color: '#06D6A0' },
  { key: 'calm', label: 'Calm', color: '#118AB2' },
  { key: 'sad', label: 'Sad', color: '#4D96FF' },
  { key: 'overwhelmed', label: 'Overwhelmed', color: '#EF476F' },
]

export default function MoodPicker({ selectedDate, currentMood, onSave }) {
  const [mood, setMood] = useState(currentMood || null)

  function handleSave() {
    if (!mood) return
    onSave(mood)
    alert('Saved mood for ' + selectedDate)
  }

  return (
    <div className="mood-picker">
      <div className="date">{selectedDate}</div>
      <div className="options">
        {MOODS.map((m) => (
          <button
            key={m.key}
            className={'mood-btn ' + (mood === m.key ? 'active' : '')}
            style={{ borderColor: m.color }}
            onClick={() => setMood(m.key)}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="actions">
        <button onClick={handleSave} disabled={!mood}>
          Save
        </button>
      </div>
    </div>
  )
}
