import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../App'
import '../index.css'

export default function Home() {
  const { setUser } = useContext(UserContext)
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  function handleSignIn(e) {
    e.preventDefault()
    const profile = { id: Date.now().toString(), email }
    setUser(profile)
    navigate('/dashboard')
  }

  return (
    <div className="page home-page">
      <div className="hero">
        <h1>Welcome back</h1>
        <p>Your mental wellness journal</p>
        <form onSubmit={handleSignIn} className="sign-in-form">
          <label>
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <div className="actions">
            <button type="submit">Sign in</button>
          </div>
        </form>
      </div>
    </div>
  )
}
