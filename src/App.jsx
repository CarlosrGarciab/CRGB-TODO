import { useEffect, useState } from 'react'
import Clock from './components/Clock'
import CompletedTasks from './components/CompletedTasks'
import LanguageList from './components/LanguageList'
import NewTask from './components/NewTask'
import PendingTasks from './components/PendingTasks'
import './App.css'

const initialTasks = [
  { id: 1, text: 'Estudiar para el examen', completed: true },
  { id: 2, text: 'Hacer las compras', completed: false },
  { id: 3, text: 'Terminar el proyecto', completed: false },
  { id: 4, text: 'Sacar la basura', completed: false },
  { id: 5, text: 'Dar de comer a los perros', completed: true },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const pendingTasks = tasks.filter((task) => !task.completed)
  const completedTasks = tasks.filter((task) => task.completed)
  const pendingTaskCount = pendingTasks.length

  useEffect(() => {
    document.title = `${pendingTaskCount} tareas pendientes`
  }, [pendingTaskCount])

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
    }

    const newList = [...tasks, newTask]

    setTasks(newList)
  }

  function DeleteTask(id) {
    const newList = tasks.filter((task) => {
      return task.id !== id
    })

    setTasks(newList)
  }

  function toggleTask(id) {
    setTasks((currentTasks) => {
      const newList = currentTasks.map((task) => {
        if (task.id === id) {
          return { ...task, completed: !task.completed }
        }
        return task
      })

      return newList
    })
  }

  return (
    <main className="app">
      <h1>Task List</h1>
      <Clock />
      <NewTask onAdd={addTask} />
      <PendingTasks
        tasks={pendingTasks}
        onDelete={DeleteTask}
        onToggle={toggleTask}
      />
      <CompletedTasks
        tasks={completedTasks}
        onDelete={DeleteTask}
        onToggle={toggleTask}
      />
      <LanguageList />
    </main>
  )
}

export default App