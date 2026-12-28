import Task from './Task'

function TaskList({ tasks, completed, onDelete, onToggle }) {
  if (tasks.length === 0) return <p>Sin tareas</p>

  return (
    <ul>
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          completed={completed}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}

export default TaskList