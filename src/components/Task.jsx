import { Link } from 'react-router-dom'
import TaskInfo from './TaskInfo'

function Task({ task, completed, onDelete, onToggle }) {
  function handleDelete() {
    if (window.confirm(`¿Seguro que quieres borrar "${task.text}"?`)) {
      onDelete(task.id)
    }
  }

  return (
    <li>
      <label className="task-label">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(task.id)}
        />
        <span
          style={{
            textDecoration: completed ? 'line-through' : 'none',
          }}
        >
          <Link to={`/tasks/${task.id}`}>{task.text}</Link>
        </span>
      </label>
      <TaskInfo task={task} />
      <button type="button" onClick={handleDelete}>
        Borrar
      </button>
    </li>
  )
}

export default Task