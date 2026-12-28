import { NavLink, Outlet } from 'react-router-dom'
import Clock from './Clock'

function Layout() {
  return (
    <main className="app">
      <h1>Task List</h1>
      <Clock />
      <nav className="menu">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/tasks/new">Nueva tarea</NavLink>
        <NavLink to="/languages">Lenguajes</NavLink>
        <NavLink to="/users">Usuarios</NavLink>
        <NavLink to="/contacts">Contactos</NavLink>
      </nav>
      <Outlet />
    </main>
  )
}

export default Layout