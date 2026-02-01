import { Button } from '@/components/ui/button'
import { FlameIcon, PlusIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Habit } from '../../domain/Habit'

export default function DashboardPage() {
   const today = new Date();
  const dateOptions: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
  const formattedDate = today.toLocaleDateString('es-ES', dateOptions);

  const [habits, setHabits] = useState<Habit[]>([])

  useEffect(() => {
    fetch('/src/temp-data/habits.json')
      .then(response => response.json())
      .then(data => setHabits(data))
      .catch(error => console.error('Error cargando hábitos:', error))
  }, [])

  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border/50">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Hábitos
              </h1>
              <p className="text-sm text-muted-foreground">{formattedDate}</p>
            </div>
            <Button asChild size="sm"
              className="bg-emerald-700 hover:bg-emerald-800 text-md">
              <Link to="/create">
                <PlusIcon className="mr-1 h-4 w-4" />
                Añadir
              </Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto">
        {habits.length === 0 ? (
          <div className="text-center py-20">
            <div
              className="inline-flex items-center justify-center rounded-full transition-all bg-muted text-muted-foreground p-8 mb-6 h-24 w-24"
            >
              <FlameIcon className='text-muted-foreground h-12 w-12'/>
            </div>
            <p className="text-xl text-neutral-800 mb-8 opacity-90">No tienes hábitos registrados aún</p>
            <Button asChild size="lg"
              className="bg-emerald-700 hover:bg-emerald-800 text-md">
              <Link to="/create">
                <PlusIcon className="mr-1 h-4 w-4" />
                Crear tu primer hábito
              </Link>
            </Button>
          </div>
        ) : (
          <div className="flex justify-center items-center flex-col gap-6 mt-4">
            {habits.map(habit => (
              <div 
                key={habit.id} 
                className="rounded-lg shadow-lg p-6 w-3/5 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-neutral-900">{habit.name}</h3>
                </div>
                <p className="text-neutral-600 mb-4 leading-relaxed">{habit.description}</p>
                <div className="space-y-2 pt-4 border-t border-neutral-200 text-sm text-neutral-500">
                  <span className="flex items-center gap-2">📅 {habit.frequencyPerWeek} vez por semana</span>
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
