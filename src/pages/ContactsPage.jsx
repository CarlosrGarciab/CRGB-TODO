import { Link } from 'react-router-dom'

function ContactsPage({ contacts }) {
  return (
    <>
      <h2>Contactos</h2>
    <Link to="/contacts/new" className="new-task-link">
      Agregar
    </Link>
        <ul>
        {contacts.map((contact) => (
            <li key={contact.id}>
              <Link to={`/contacts/${contact.id}`}>{contact.name}</Link>
            </li>
        ))}
        </ul>
    </>
  )
}

export default ContactsPage