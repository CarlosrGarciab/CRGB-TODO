const priorityLabels = { low: 'Baja', medium: 'Media', high: 'Alta' }

function TaskInfo({ task }) {
  return (
    <div className="task-info">
      {task.priority && <span>Prioridad: {priorityLabels[task.priority]}</span>}
      {task.date && <span>Vence: {task.date.split('-').reverse().join('/')}</span>}
    </div>
  )
}

export default TaskInfo
