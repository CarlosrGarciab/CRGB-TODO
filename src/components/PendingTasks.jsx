import TaskList from './TaskList'

function PendingTasks({ tasks, onDelete, onToggle }) {
  return (
    <section>
      <h2>Pendientes</h2>
      <TaskList
        tasks={tasks}
        completed={false}
        onDelete={onDelete}
        onToggle={onToggle}
      />
    </section>
  )
}

export default PendingTasks
