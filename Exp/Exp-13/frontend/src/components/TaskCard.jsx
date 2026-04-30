function TaskCard({ task, onDelete }) {
  const dueDate = task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "No due date";

  return (
    <article className="task-card">
      <div className="task-card-top">
        <div>
          <h3>{task.title}</h3>
          <p className="task-desc">{task.description || "No description"}</p>
        </div>

        <button className="delete-btn" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>

      <div className="tag-row">
        <span className="pill">{task.category}</span>
        <span className={`pill ${task.priority.toLowerCase()}`}>{task.priority}</span>
        <span className="pill status">{task.status}</span>
      </div>

      <div className="task-meta">
        <span>Due: {dueDate}</span>
        <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
      </div>

      {task.tags?.length > 0 && (
        <div className="tags">
          {task.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export default TaskCard;