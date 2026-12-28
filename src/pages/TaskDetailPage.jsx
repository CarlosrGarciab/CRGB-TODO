import { Link, useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'
import ErrorMessage from '../components/ErrorMessage'
import TaskInfo from '../components/TaskInfo'

function TaskDetailPage({ tasks, loading, error }) {
  const { id } = useParams()
  const task = tasks.find((task) => task.id === Number(id))

  if (loading) return <p>Cargando...</p>
  if (error) return <ErrorMessage message={error} />

  if (!task) {
    return (
      <>
        <p>No existe</p>
        <BackLink />
      </>
    )
  }

  return (
    <article>
      <h2>{task.text}</h2>
      <TaskInfo task={task} />
      <Link to="edit">Editar</Link>
      <BackLink />
    </article>
  )
}

export default TaskDetailPage
