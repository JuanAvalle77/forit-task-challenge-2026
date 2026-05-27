import { useState } from 'react'

function TaskForm({ editingTask, onCancelEdit, onSubmit }) {
  const [title, setTitle] = useState(editingTask ? editingTask.title : '')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (title.trim() === '') {
      setError('Ingresa un titulo para la tarea.')
      return
    }

    onSubmit(title.trim())
    setTitle('')
    setError('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="task-title">
        {editingTask ? 'Editar tarea' : 'Nueva tarea'}
      </label>

      <div className="form-row">
        <input
          id="task-title"
          type="text"
          value={title}
          placeholder="Ej: Repasar endpoints"
          onChange={(event) => setTitle(event.target.value)}
        />
        <button type="submit">{editingTask ? 'Guardar' : 'Agregar'}</button>
      </div>

      {editingTask && (
        <button className="secondary-button" type="button" onClick={onCancelEdit}>
          Cancelar edicion
        </button>
      )}

      {error && <p className="form-error">{error}</p>}
    </form>
  )
}

export default TaskForm
