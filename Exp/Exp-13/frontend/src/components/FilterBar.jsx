function FilterBar({ filters, setFilters }) {
  return (
    <section className="filters">
      <input
        type="text"
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, search: e.target.value }))
        }
      />

      <select
        value={filters.category}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, category: e.target.value }))
        }
      >
        <option value="All">All Categories</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Study">Study</option>
        <option value="Health">Health</option>
        <option value="Finance">Finance</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, priority: e.target.value }))
        }
      >
        <option value="All">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <select
        value={filters.status}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, status: e.target.value }))
        }
      >
        <option value="All">All Status</option>
        <option value="Todo">Todo</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>

      <select
        value={filters.sortBy}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, sortBy: e.target.value }))
        }
      >
        <option value="createdAt">Newest</option>
        <option value="title">Title</option>
        <option value="dueDate">Due Date</option>
        <option value="priority">Priority</option>
      </select>

      <select
        value={filters.order}
        onChange={(e) =>
          setFilters((prev) => ({ ...prev, order: e.target.value }))
        }
      >
        <option value="desc">Descending</option>
        <option value="asc">Ascending</option>
      </select>
    </section>
  );
}

export default FilterBar;