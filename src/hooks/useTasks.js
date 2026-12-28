import { useEffect, useState } from 'react'
import { createTask, deleteTask, getTasks, updateTask } from '../api/tasks'

const errorMessage = 'No se pudo conectar con el backend. Enciéndelo y recarga la página.'

export function useTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getTasks()
      .then((data) => setTasks(data))
      .catch(() => setError(errorMessage))
      .finally(() => setLoading(false))
  }, [])

  async function addTask(task) {
    try {
      const newTask = await createTask(task)
      setTasks((prev) => [...prev, newTask])
    } catch {
      setError(errorMessage)
    }
  }

  async function editTask(id, changes) {
    try {
      const newTask = await updateTask(id, changes)
      setTasks((prev) => prev.map((task) => (task.id === id ? newTask : task)))
    } catch {
      setError(errorMessage)
    }
  }

  function toggleTask(id) {
    const task = tasks.find((task) => task.id === id)
    editTask(id, { done: !task.done })
  }

  async function removeTask(id) {
    try {
      await deleteTask(id)
      setTasks((prev) => prev.filter((task) => task.id !== id))
    } catch {
      setError(errorMessage)
    }
  }

  return { tasks, loading, error, addTask, editTask, toggleTask, removeTask }
}
