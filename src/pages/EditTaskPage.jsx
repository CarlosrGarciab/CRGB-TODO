import { useNavigate, useParams } from 'react-router-dom'
import BackLink from '../components/BackLink'
import TaskForm from '../components/TaskForm'

function EditTaskPage({ tasks, onEdit }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const task = tasks.find((task) => task.id === Number(id))

  if (!task) {
    return (
      <>
        <p>No existe</p>
        <BackLink />
      </>
    )
  }

  function handleSave(text) {
    onEdit(task.id, text)
    navigate('/')
  }

  return (
    <>
      <TaskForm initialText={task.text} onSave={handleSave} />
      <BackLink />
    </>
  )
}

export default EditTaskPage
