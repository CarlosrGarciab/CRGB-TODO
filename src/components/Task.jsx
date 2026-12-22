function Task({ task, onDelete, onToggle }) {
  return (
    <li>
      <label className="task-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span
          style={{
            textDecoration: task.completed ? 'line-through' : 'none',
          }}
        >
          {task.text}
        </span>
      </label>
      <button type="button" onClick={() => onDelete(task.id)}>
        Borrar
      </button>
    </li>
  )
}

export default Task