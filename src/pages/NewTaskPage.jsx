import { useNavigate } from 'react-router-dom'
import BackLink from '../components/BackLink'
import TaskForm from '../components/TaskForm'

function NewTaskPage({ onAdd }) {
  const navigate = useNavigate()

  function handleSave(task) {
    onAdd(task)
    navigate('/')
  }

  return (
    <>
      <TaskForm buttonText="Agregar" onSave={handleSave} />
      <BackLink />
    </>
  )
}

export default NewTaskPage
