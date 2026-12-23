import { Link } from 'react-router-dom'

function Task({ task, completed, onDelete, onToggle }) {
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
      <button type="button" onClick={() => onDelete(task.id)}>
        Borrar
      </button>
    </li>
  )
}

export default Task