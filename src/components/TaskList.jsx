import { useState } from 'react'
import Task from './Task'

function TaskList({ tasks, onDelete, onToggle }) {
  const [clicks, setClicks] = useState(0)

  function DeleteTask(id) {
    const newClicks = clicks + 1

    setClicks(newClicks)

    console.log('Delete task:', id)
    onDelete(id)
  }

  if (tasks.length === 0) {
    return (
      <>
        <p>{clicks} clicks</p>
        <p>Sin tareas</p>
      </>
    )
  }

  return (
    <>
      <p>{clicks} clicks</p>
      <ul>
        {tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            onDelete={DeleteTask}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </>
  )
}

export default TaskList