import React, { useContext, useEffect, useState } from 'react'
import { UserContext } from '../App'
import { useNavigate } from 'react-router-dom'
import Calendar from '../components/Calendar'
import MoodPicker from '../components/MoodPicker'
import MoodChart from '../components/MoodChart'
import Recommendations from '../components/Recommendations'

export default function Dashboard() {
  const { user, setUser } = useContext(UserContext)
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState(() =>
    new Date().toISOString().slice(0, 10),
  )
  const [entries, setEntries] = useState(() => {
    try {
      const raw = localStorage.getItem('mw_entries')
      return raw ? JSON.parse(raw) : {}
    } catch (e) {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem('mw_entries', JSON.stringify(entries))
  }, [entries])

  function handleSignOut() {
    setUser(null)
    navigate('/')
  }

  function saveMood(date, mood) {
    setEntries((prev) => ({ ...prev, [date]: { mood, ts: Date.now() } }))
  }

  const weeklyData = (() => {
    // build last 7 days moods array
    const list = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      list.push({ date: key, entry: entries[key]?.mood || null })
    }
    return list
  })()

  return (
    <div className="page dashboard">
      <header className="topbar">
        <h2>Hello, {user?.email}</h2>
        <div className="top-actions">
          <button onClick={handleSignOut}>Sign out</button>
        </div>
      </header>

      <section className="widget">
        <h3>How was your day?</h3>
        <MoodPicker
          selectedDate={selectedDate}
          currentMood={entries[selectedDate]?.mood}
          onSave={(m) => saveMood(selectedDate, m)}
        />
      </section>

      <main className="content">
        <aside className="calendar-col">
          <Calendar
            entries={entries}
            selectedDate={selectedDate}
            onSelectDate={(d) => setSelectedDate(d)}
          />
        </aside>

        <section className="analysis-col">
          <MoodChart weeklyData={weeklyData} />
          <Recommendations weeklyData={weeklyData} />
        </section>
      </main>
    </div>
  )
}
