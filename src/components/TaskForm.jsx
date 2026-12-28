import { useState } from 'react'
import ErrorMessage from './ErrorMessage'

const initialForm = { text: '', priority: 'medium', date: '' }

function TaskForm({ initialTask, onSave, buttonText = 'Guardar' }) {
  const [form, setForm] = useState({ ...initialForm, ...initialTask })
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newText = form.text.trim()
    const today = new Date().toLocaleDateString('en-CA')
    const dateChanged = form.date !== (initialTask?.date ?? '')

    if (!newText) return setError('Campo vacío')
    if (newText.length > 100) return setError('Máximo de 100 caracteres')
    if (form.date && dateChanged && form.date < today) {
      return setError('El vencimiento no puede ser anterior a hoy')
    }

    setError('')
    onSave({ text: newText, priority: form.priority, date: form.date })
    if (!initialTask) setForm(initialForm)
  }

  return (
    <form className="new-task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="text"
        value={form.text}
        onChange={handleChange}
        placeholder="Escribe una nueva tarea"
      />
      <ErrorMessage message={error} />
      <select name="priority" value={form.priority} onChange={handleChange}>
        <option value="low">Baja</option>
        <option value="medium">Media</option>
        <option value="high">Alta</option>
      </select>
      <label className="due-date">
        Vencimiento (opcional)
        <input type="date" name="date" value={form.date} onChange={handleChange} />
      </label>
      <button type="submit">{buttonText}</button>
    </form>
  )
}

export default TaskForm
