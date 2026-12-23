import { useCounter } from '../hooks/useCounter'
import Task from './Task'

function TaskList({ tasks, completed, onDelete, onToggle }) {
  const { count, sum } = useCounter()

  function DeleteTask(id) {
    sum()
    console.log('Delete task:', id)
    onDelete(id)
  }

  if (tasks.length === 0) {
    return (
      <>
        <p>{count} clicks</p>
        <p>Sin tareas</p>
      </>
    )
  }

  return (
    <>
      <p>{count} clicks</p>
      <ul>
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            completed={completed}
            onDelete={DeleteTask}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </>
  )
}

export default TaskList