import TaskList from './TaskList'

function CompletedTasks({ tasks, onDelete, onToggle }) {
  return (
    <section>
      <h2>Completadas</h2>
      <TaskList tasks={tasks} onDelete={onDelete} onToggle={onToggle} />
    </section>
  )
}

export default CompletedTasks
