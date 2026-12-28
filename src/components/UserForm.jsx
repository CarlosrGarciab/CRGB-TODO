import { useState } from 'react'
import ErrorMessage from './ErrorMessage'

function UserForm({ onSave }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim()) return setError('El nombre es obligatorio')
    if (!email.includes('@')) return setError('El email no es válido')

    setError('')
    onSave({ name: name.trim(), email: email.trim() })
    setName('')
    setEmail('')
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Nombre"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <input
        name="email"
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <ErrorMessage message={error} />
      <button type="submit">Agregar</button>
    </form>
  )
}

export default UserForm