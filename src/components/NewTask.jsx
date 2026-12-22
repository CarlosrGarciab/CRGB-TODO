import { useState } from 'react'

function NewTask({ onAdd }) {
  const [text, setText] = useState('')

  function addNewTask() {
    onAdd(text)
    setText('')
  }

  return (
    <div className="new-task-form">
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Escribe una nueva tarea"
      />
      <button type="button" onClick={addNewTask}>
        Agregar
      </button>
    </div>
  )
}

export default NewTask
