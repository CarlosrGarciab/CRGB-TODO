import { useNavigate, useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'
import ErrorMessage from '../components/ErrorMessage'
import TaskForm from '../components/TaskForm'

function EditTaskPage({ tasks, loading, error, onEdit }) {
  const { id } = useParams()
  const navigate = useNavigate()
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

  function handleSave(changes) {
    onEdit(task.id, changes)
    navigate('/')
  }

  return (
    <>
      <TaskForm initialTask={task} onSave={handleSave} />
      <BackLink />
    </>
  )
}

export default EditTaskPage
