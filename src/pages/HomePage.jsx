import { Link } from 'react-router-dom'
import CompletedTasks from '../components/CompletedTasks'
import PendingTasks from '../components/PendingTasks'

function HomePage({
  pendingTasks,
  completedTasks,
  setPendingTasks,
  setCompletedTasks,
}) {
  function deletePendingTask(id) {
    setPendingTasks(pendingTasks.filter((task) => task.id !== id))
  }

  function deleteCompletedTask(id) {
    setCompletedTasks(completedTasks.filter((task) => task.id !== id))
  }

  function completeTask(id) {
    const task = pendingTasks.find((task) => task.id === id)

    deletePendingTask(id)
    setCompletedTasks([...completedTasks, task])
  }

  function reopenTask(id) {
    const task = completedTasks.find((task) => task.id === id)

    deleteCompletedTask(id)
    setPendingTasks([...pendingTasks, task])
  }

  return (
    <>
      <p>
        <Link to="/tasks/new" className="new-task-link">
          Nueva tarea
        </Link>
      </p>
      <PendingTasks
        tasks={pendingTasks}
        onDelete={deletePendingTask}
        onToggle={completeTask}
      />
      <CompletedTasks
        tasks={completedTasks}
        onDelete={deleteCompletedTask}
        onToggle={reopenTask}
      />
    </>
  )
}

export default HomePage
