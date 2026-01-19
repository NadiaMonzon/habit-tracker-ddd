import { useEffect, useState } from 'react'
import './LandingPage.css'

interface Habit {
  id: string
  name: string
  description: string
  frequency: string
  createdAt: string
}

export default function LandingPage() {
  const [habits, setHabits] = useState<Habit[]>([])

  useEffect(() => {
    fetch('/src/data/habits.json')
      .then(response => response.json())
      .then(data => setHabits(data))
      .catch(error => console.error('Error cargando hábitos:', error))
  }, [])

  return (
    <div className="landing-page">
      <header className="landing-header">
        <h1>Mis Hábitos</h1>
        <p className="subtitle">Registra y mantén un seguimiento de tus hábitos diarios</p>
      </header>

      <main className="landing-main">
        {habits.length === 0 ? (
          <div className="empty-state">
            <p>No tienes hábitos registrados aún</p>
            <button className="btn-primary">Crear tu primer hábito</button>
          </div>
        ) : (
          <div className="habits-grid">
            {habits.map(habit => (
              <div key={habit.id} className="habit-card">
                <div className="habit-header">
                  <h3>{habit.name}</h3>
                </div>
                <p className="habit-description">{habit.description}</p>
                <div className="habit-meta">
                  <span className="frequency">📅 {habit.frequency}</span>
                  <span className="created">Desde {habit.createdAt}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
