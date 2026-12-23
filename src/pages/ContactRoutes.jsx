import { Navigate, Route, Routes } from 'react-router-dom'
import { contacts as initialContacts } from '../data/contacts'
import { useLocalStorage } from '../hooks/useLocalStorage'
import ContactDetailPage from './ContactDetailPage'
import ContactsPage from './ContactsPage'
import NewContactPage from './NewContactPage'

function ContactRoutes() {
  const [contacts, setContacts] = useLocalStorage('contacts', initialContacts)

  const addContact = (form) => {
    const newContact = { id: Date.now(), name: form.name, email: form.email }
    setContacts([...contacts, newContact])
  }

  return (
    <Routes>
      <Route path="/" element={<ContactsPage contacts={contacts} />} />
      <Route path="/new" element={<NewContactPage onAdd={addContact} />} />
      <Route path="/:id" element={<ContactDetailPage contacts={contacts} />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  )
}

export default ContactRoutes
