import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { useTasks } from './hooks/useTasks'
import EditTaskPage from './pages/EditTaskPage'
import HomePage from './pages/HomePage'
import LanguagesPage from './pages/LanguagesPage'
import UsersPage from './pages/UsersPage'
import NewTaskPage from './pages/NewTaskPage'
import NotFoundPage from './pages/NotFoundPage'
import TaskDetailPage from './pages/TaskDetailPage'
import ContactRoutes from './pages/ContactRoutes'
import './App.css'

function App() {
  const { tasks, loading, error, addTask, editTask, toggleTask, removeTask } = useTasks()
  const pendingTaskCount = tasks.filter((task) => !task.done).length

  useEffect(() => {
    document.title = `${pendingTaskCount} tareas pendientes`
  }, [pendingTaskCount])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <HomePage
              tasks={tasks}
              loading={loading}
              error={error}
              onToggle={toggleTask}
              onDelete={removeTask}
            />
          }
        />
        <Route path="/tasks/new" element={<NewTaskPage onAdd={addTask} />} />
        <Route path="/tasks/:id" element={<TaskDetailPage tasks={tasks} loading={loading} error={error} />} />
        <Route
          path="/tasks/:id/edit"
          element={<EditTaskPage tasks={tasks} loading={loading} error={error} onEdit={editTask} />}
        />
        <Route path="/languages" element={<LanguagesPage />} />
        <Route path="/users" element={<UsersPage />}></Route>
        <Route path="/contacts/*" element={<ContactRoutes />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App