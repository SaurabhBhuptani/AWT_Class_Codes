import { useEffect, useState } from "react";
import Header from "./components/Header";
import StatsPanel from "./components/StatsPanel";
import FilterBar from "./components/FilterBar";
import TaskForm, { initialForm } from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import { addTask, getTaskStats, getTasks, removeTask } from "./api/tasks";

function App() {
  const [form, setForm] = useState(initialForm);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    priority: "All",
    status: "All",
    sortBy: "createdAt",
    order: "desc",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const loadTasks = async () => {
    const res = await getTasks(filters);
    setTasks(res.data.data);
  };

  const loadStats = async () => {
    const res = await getTaskStats();
    setStats(res.data.data);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        await Promise.all([loadTasks(), loadStats()]);
      } catch (error) {
        setMessage(error.response?.data?.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [filters]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setMessage("Task title is required");
      return;
    }

    try {
      setLoading(true);
      const tagsArray = form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

      await addTask({
        title: form.title,
        description: form.description,
        category: form.category,
        priority: form.priority,
        status: form.status,
        dueDate: form.dueDate || null,
        tags: tagsArray,
      });

      setForm(initialForm);
      setMessage("Task created successfully");

      await Promise.all([loadTasks(), loadStats()]);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeTask(id);
      setMessage("Task deleted successfully");
      await Promise.all([loadTasks(), loadStats()]);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete task");
    }
  };

  return (
    <div className="app-shell">
      <Header />

      <main className="layout">
        <div className="left-column">
          <StatsPanel stats={stats} />
          <TaskForm
            form={form}
            setForm={setForm}
            onSubmit={handleSubmit}
            loading={loading}
          />
        </div>

        <div className="right-column">
          <section className="card">
            <div className="card-title">
              <h2>Task Library</h2>
              <p>Search, filter, and manage your saved tasks</p>
            </div>

            <FilterBar filters={filters} setFilters={setFilters} />

            {message && <div className="notice">{message}</div>}

            {loading ? (
              <div className="empty-state">Loading tasks...</div>
            ) : tasks.length === 0 ? (
              <div className="empty-state">No tasks found</div>
            ) : (
              <div className="task-grid">
                {tasks.map((task) => (
                  <TaskCard key={task._id} task={task} onDelete={handleDelete} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;