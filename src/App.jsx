import ListaTareas from './components/ListaTareas'
import './App.css'

const tareas = [
  { id: 1, texto: 'Estudiar para el examen', hecha: true },
  { id: 2, texto: 'Hacer las compras', hecha: false },
  { id: 3, texto: 'Terminar el proyecto', hecha: false },
  { id: 4, texto: 'Sacar la basura', hecha: false },
  { id: 5, texto: 'Dar de comer a los perros', hecha: true },
]

function App() {
  return (
    <main className="app">
      <h1>Lista de tareas</h1>
      <ListaTareas tareas={tareas}/>
    </main>
  )
}

export default App