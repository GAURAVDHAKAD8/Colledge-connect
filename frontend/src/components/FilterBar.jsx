import "./FilterBar.css";

export default function FilterBar({ filters, onChange, taskCount }) {
  const handleChange = (key) => (e) => {
    onChange({ ...filters, [key]: e.target.value });
  };

  return (
    <div className="filter-bar">
      <span className="filter-bar__count">
        {taskCount} task{taskCount !== 1 ? "s" : ""}
      </span>

      <div className="filter-bar__controls">
        <select value={filters.status} onChange={handleChange("status")}>
          <option value="">All status</option>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>

        <select value={filters.priority} onChange={handleChange("priority")}>
          <option value="">All priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select value={filters.sortBy} onChange={handleChange("sortBy")}>
          <option value="createdAt">Sort: newest</option>
          <option value="dueDate">Sort: due date</option>
          <option value="priority">Sort: priority</option>
          <option value="title">Sort: title</option>
        </select>
      </div>
    </div>
  );
}
