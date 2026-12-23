import { useNavigate, useParams } from 'react-router-dom'

function ContactDetailPage({ contacts }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const contact = contacts.find((contact) => contact.id === Number(id))

  if (!contact) return <p>Contacto no encontrado</p>

  return (
    <>
      <h2>{contact.name}</h2>
      <p>{contact.email}</p>
      <button type="button" onClick={() => navigate('/contacts')}>Volver</button>
    </>
  )
}

export default ContactDetailPage