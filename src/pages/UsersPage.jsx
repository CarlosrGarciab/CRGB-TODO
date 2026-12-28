import { useState, useEffect } from 'react'
import { createUser, getUsers } from '../api/users'
import ErrorMessage from '../components/ErrorMessage'
import UserForm from '../components/UserForm'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getUsers()
      .then((data) => setUsers(data))
      .catch(() => setError('No se pudieron cargar los usuarios'))
      .finally(() => setLoading(false))
  }, [])

  async function addUser(user) {
    try {
      const newUser = await createUser(user)
      setUsers((prev) => [...prev, newUser])
    } catch {
      setError('No se pudo guardar el usuario')
    }
  }

  if (loading) return <p>Cargando...</p>
  if (error) return <ErrorMessage message={error} />

  return (
    <>
      <h2>Usuarios</h2>
      <UserForm onSave={addUser} />
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </>
  )
}

export default UsersPage