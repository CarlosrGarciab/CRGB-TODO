import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'

function NewContactPage( {onAdd} ) {
    const [form, setForm] = useState({ name: '', email: '' })

    const navigate = useNavigate()

    const changeName = (event) => {
        setForm({ name: event.target.value, email: form.email })
    }

    const changeEmail = (event) => {
        setForm({ name: form.name, email: event.target.value })
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        if (form.name.trim() === '') {
                setError('El nombre es obligatorio')
                return
            }
        if (!form.email.includes('@')) {
                setError('El email tiene que tener @')
                return
            }
            setError('')
        onAdd(form)
        navigate('/contacts')
    }

    const [error, setError] = useState('')

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <>
            <h2>Nuevo contacto</h2>
            <input
                name='name'
                placeholder='Nombre'
                value={form.name}
                onChange={changeName}
            />
            <input
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={changeEmail}
            />
            </>
            <ErrorMessage message={error} />
            <button type='submit'>Guardar</button>
            <button type="button" onClick={() => navigate('/contacts')}>Volver</button>
        </form>
    )
}
export default NewContactPage