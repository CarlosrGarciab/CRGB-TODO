import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { useLocalStorage } from './hooks/useLocalStorage'
import EditTaskPage from './pages/EditTaskPage'
import HomePage from './pages/HomePage'
import LanguagesPage from './pages/LanguagesPage'
import NewTaskPage from './pages/NewTaskPage'
import NotFoundPage from './pages/NotFoundPage'
import TaskDetailPage from './pages/TaskDetailPage'
import ContactRoutes from './pages/ContactRoutes'
import './App.css'

function App() {
  const [pendingTasks, setPendingTasks] = useLocalStorage('pendingTasks', [])
  const [completedTasks, setCompletedTasks] = useLocalStorage('completedTasks', [])
  const allTasks = [...pendingTasks, ...completedTasks]
  const pendingTaskCount = pendingTasks.length

  useEffect(() => {
    document.title = `${pendingTaskCount} tareas pendientes`
  }, [pendingTaskCount])

  function addTask(text) {
    setPendingTasks([...pendingTasks, { id: Date.now(), text: text }])
  }

  function editTask(id, text) {
    const updateText = (task) => (task.id === id ? { ...task, text } : task)

    setPendingTasks(pendingTasks.map(updateText))
    setCompletedTasks(completedTasks.map(updateText))
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <HomePage
              pendingTasks={pendingTasks}
              completedTasks={completedTasks}
              setPendingTasks={setPendingTasks}
              setCompletedTasks={setCompletedTasks}
            />
          }
        />
        <Route path="/tasks/new" element={<NewTaskPage onAdd={addTask} />} />
        <Route path="/tasks/:id" element={<TaskDetailPage tasks={allTasks} />} />
        <Route
          path="/tasks/:id/edit"
          element={<EditTaskPage tasks={allTasks} onEdit={editTask} />}
        />
        <Route path="/languages" element={<LanguagesPage />} />
        <Route path="/contacts/*" element={<ContactRoutes />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App