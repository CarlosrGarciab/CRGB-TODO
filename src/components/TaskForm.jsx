import { useState } from 'react'

const initialForm = { text: '', priority: 'medium', date: '' }

function TaskForm({ initialText = '', onSave, buttonText = 'Guardar' }) {
  const [form, setForm] = useState({ ...initialForm, text: initialText })
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newText = form.text.trim()

    if (!newText) return setError('Campo vacío')
    if (newText.length > 100) return setError('Máximo de 100 caracteres')

    setError('')
    onSave(newText)
    if (!initialText) setForm(initialForm)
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
      {error && <p className="error">{error}</p>}
      <select name="priority" value={form.priority} onChange={handleChange}>
        <option value="low">Baja</option>
        <option value="medium">Media</option>
        <option value="high">Alta</option>
      </select>
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
      />
      <button type="submit">{buttonText}</button>
    </form>
  )
}

export default TaskForm
