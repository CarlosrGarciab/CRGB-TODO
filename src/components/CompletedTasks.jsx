import TaskList from './TaskList'

function CompletedTasks({ tasks, onDelete, onToggle }) {
  return (
    <section>
      <h2>Completadas</h2>
      <TaskList
        tasks={tasks}
        completed={true}
        onDelete={onDelete}
        onToggle={onToggle}
      />
    </section>
  )
}

export default CompletedTasks
