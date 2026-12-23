import { Link, useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'

function TaskDetailPage({ tasks }) {
  const { id } = useParams()
  const task = tasks.find((task) => task.id === Number(id))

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
      <Link to="edit">Editar</Link>
      <BackLink />
    </article>
  )
}

export default TaskDetailPage
