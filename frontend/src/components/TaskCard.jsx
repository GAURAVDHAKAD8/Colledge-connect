import "./TaskCard.css";

const STATUS_LABEL = { todo: "To do", "in-progress": "In progress", done: "Done" };
const PRIORITY_LABEL = { low: "Low", medium: "Med", high: "High" };

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

export default function TaskCard({ task, onEdit, onDelete, onCycleStatus }) {
  const due = formatDate(task.dueDate);
  const isOverdue = task.dueDate && task.status !== "done" && new Date(task.dueDate) < new Date(new Date().toDateString());

  return (
    <div className={`task-card task-card--${task.priority} task-card--${task.status}`}>
      <button
        className="task-card__status-toggle"
        title="Click to cycle status"
        onClick={() => onCycleStatus(task)}
      >
        {task.status === "done" ? "✓" : ""}
      </button>

      <div className="task-card__body">
        <div className="task-card__top">
          <h3 className="task-card__title">{task.title}</h3>
          <span className={`task-card__priority task-card__priority--${task.priority}`}>
            {PRIORITY_LABEL[task.priority]}
          </span>
        </div>

        {task.description && <p className="task-card__desc">{task.description}</p>}

        <div className="task-card__meta">
          <span className="task-card__status-label">{STATUS_LABEL[task.status]}</span>
          {due && (
            <span className={`task-card__due ${isOverdue ? "task-card__due--overdue" : ""}`}>
              due {due}
            </span>
          )}
        </div>
      </div>

      <div className="task-card__actions">
        <button onClick={() => onEdit(task)} title="Edit">
          edit
        </button>
        <button onClick={() => onDelete(task)} title="Delete" className="task-card__delete">
          delete
        </button>
      </div>
    </div>
  );
}
