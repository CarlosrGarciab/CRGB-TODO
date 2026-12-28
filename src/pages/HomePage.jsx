import { useState } from 'react'
import { Link } from 'react-router-dom'
import CompletedTasks from '../components/CompletedTasks'
import ErrorMessage from '../components/ErrorMessage'
import PendingTasks from '../components/PendingTasks'

function HomePage({ tasks, loading, error, onToggle, onDelete }) {
  const [filter, setFilter] = useState('all')
  const pendingTasks = tasks.filter((task) => !task.done)
  const completedTasks = tasks.filter((task) => task.done)

  if (loading) return <p>Cargando...</p>
  if (error) return <ErrorMessage message={error} />

  return (
    <>
      <p>
        <Link to="/tasks/new" className="new-task-link">
          Nueva tarea
        </Link>
      </p>
      <label>
        Mostrar:{' '}
        <select value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="all">Todas</option>
          <option value="pending">Pendientes</option>
          <option value="completed">Hechas</option>
        </select>
      </label>
      {filter !== 'completed' && (
        <PendingTasks tasks={pendingTasks} onDelete={onDelete} onToggle={onToggle} />
      )}
      {filter !== 'pending' && (
        <CompletedTasks tasks={completedTasks} onDelete={onDelete} onToggle={onToggle} />
      )}
    </>
  )
}

export default HomePage
