function TaskItem({ task, onDelete, onEdit, onToggle }) {
  return (
    <li className="task-item">
      <label className="task-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
        />
        <span className={task.completed ? 'completed' : ''}>{task.title}</span>
      </label>

      <div className="task-actions">
        <button type="button" onClick={() => onEdit(task)}>
          Editar
        </button>
        <button className="danger-button" type="button" onClick={() => onDelete(task.id)}>
          Eliminar
        </button>
      </div>
    </li>
  )
}

export default TaskItem
