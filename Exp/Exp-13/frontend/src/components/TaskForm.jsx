const initialForm = {
  title: "",
  description: "",
  category: "Work",
  priority: "Medium",
  status: "Todo",
  dueDate: "",
  tags: "",
};

function TaskForm({ form, setForm, onSubmit, loading }) {
  return (
    <section className="card">
      <div className="card-title">
        <h2>Create New Task</h2>
        <p>Save a task directly to MongoDB</p>
      </div>

      <form onSubmit={onSubmit} className="task-form">
        <input
          type="text"
          placeholder="Task title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Task description"
          rows="4"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div className="form-grid">
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
            <option value="Health">Health</option>
            <option value="Finance">Finance</option>
          </select>

          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
        </div>

        <input
          type="text"
          placeholder="Tags separated by commas (ui, backend, urgent)"
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Task"}
        </button>
      </form>
    </section>
  );
}

export { initialForm };
export default TaskForm;