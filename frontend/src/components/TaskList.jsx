import { useEffect, useState } from 'react'
import TaskForm from './TaskForm.jsx'
import TaskItem from './TaskItem.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

function TaskList() {
  const [tasks, setTasks] = useState([])
  const [editingTask, setEditingTask] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    fetch(`${API_URL}/tasks`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudieron obtener las tareas.')
        }

        return response.json()
      })
      .then((data) => {
        if (!ignore) {
          setTasks(data)
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message)
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsLoading(false)
        }
      })

    return () => {
      ignore = true
    }
  }, [])

  const handleSubmit = async (title) => {
    const isEditing = Boolean(editingTask)
    const url = isEditing ? `${API_URL}/tasks/${editingTask.id}` : `${API_URL}/tasks`
    const method = isEditing ? 'PUT' : 'POST'

    try {
      setError('')

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'No se pudo guardar la tarea.')
      }

      const savedTask = await response.json()

      setTasks((currentTasks) => {
        if (isEditing) {
          return currentTasks.map((task) => (task.id === savedTask.id ? savedTask : task))
        }

        return [...currentTasks, savedTask]
      })

      setEditingTask(null)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleToggle = async (taskToUpdate) => {
    try {
      setError('')

      const response = await fetch(`${API_URL}/tasks/${taskToUpdate.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed: !taskToUpdate.completed }),
      })

      if (!response.ok) {
        throw new Error('No se pudo actualizar la tarea.')
      }

      const updatedTask = await response.json()

      setTasks((currentTasks) =>
        currentTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
      )
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (taskId) => {
    const shouldDelete = window.confirm('Seguro que queres eliminar esta tarea?')

    if (!shouldDelete) {
      return
    }

    try {
      setError('')

      const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('No se pudo eliminar la tarea.')
      }

      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))

      if (editingTask?.id === taskId) {
        setEditingTask(null)
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">ForIT Challenge 2026</p>
        <h1>Lista de tareas</h1>
        <p className="intro">
          Crea, edita, completa y elimina tareas usando React, Vite y una API con Express.
        </p>
      </section>

      <section className="tasks-card">
        <TaskForm
          key={editingTask ? editingTask.id : 'new-task'}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
          onSubmit={handleSubmit}
        />

        {error && <p className="api-error">{error}</p>}
        {isLoading && <p className="empty-state">Cargando tareas...</p>}

        {!isLoading && tasks.length === 0 && (
          <p className="empty-state">Todavia no hay tareas. Agrega la primera.</p>
        )}

        {!isLoading && tasks.length > 0 && (
          <ul className="task-list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onDelete={handleDelete}
                onEdit={setEditingTask}
                onToggle={handleToggle}
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default TaskList
