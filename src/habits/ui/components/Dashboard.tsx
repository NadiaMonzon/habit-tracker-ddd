import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

interface Habit {
  id: string
  name: string
  description: string
  frequency: string
  createdAt: string
}

export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>([])

  useEffect(() => {
    fetch('/src/data/habits.json')
      .then(response => response.json())
      .then(data => setHabits(data))
      .catch(error => console.error('Error cargando hábitos:', error))
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-purple-600 to-purple-800 p-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-3">Mis Hábitos</h1>
        <p className="text-lg text-purple-100">Registra y mantén un seguimiento de tus hábitos diarios</p>
      </header>

      <main className="max-w-6xl mx-auto">
        {habits.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-white mb-8 opacity-90">No tienes hábitos registrados aún</p>
            <Button 
              size="lg"
              className="bg-white text-purple-600 hover:bg-purple-50"
            >
              Crear tu primer hábito
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {habits.map(habit => (
              <div 
                key={habit.id} 
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{habit.name}</h3>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{habit.description}</p>
                <div className="space-y-2 pt-4 border-t border-gray-200 text-sm text-gray-500">
                  <span className="flex items-center gap-2">📅 {habit.frequency}</span>
                  <span className="flex items-center gap-2">📆 Desde {habit.createdAt}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
