import { useState, useEffect } from "react";
import "./TaskForm.css";

const EMPTY_FORM = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
};

export default function TaskForm({ onSubmit, onCancel, initialData, isOpen }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || "",
        description: initialData.description || "",
        status: initialData.status || "todo",
        priority: initialData.priority || "medium",
        dueDate: initialData.dueDate ? initialData.dueDate.slice(0, 10) : "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validate = () => {
    const next = {};
    if (!form.title.trim()) {
      next.title = "Title is required";
    } else if (form.title.trim().length < 3) {
      next.title = "Title must be at least 3 characters";
    } else if (form.title.trim().length > 100) {
      next.title = "Title cannot exceed 100 characters";
    }

    if (form.description.length > 500) {
      next.description = "Description cannot exceed 500 characters";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      dueDate: form.dueDate || null,
    });
  };

  if (!isOpen) return null;

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__row">
        <div className="task-form__field task-form__field--grow">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="e.g. Fix pagination bug"
            value={form.title}
            onChange={handleChange}
            autoFocus
          />
          {errors.title && <span className="task-form__error">{errors.title}</span>}
        </div>
      </div>

      <div className="task-form__field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows={2}
          placeholder="Optional details..."
          value={form.description}
          onChange={handleChange}
        />
        {errors.description && <span className="task-form__error">{errors.description}</span>}
      </div>

      <div className="task-form__row">
        <div className="task-form__field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="task-form__field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="task-form__field">
          <label htmlFor="dueDate">Due date</label>
          <input id="dueDate" name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
        </div>
      </div>

      <div className="task-form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn--accent">
          {initialData ? "Save changes" : "Add task"}
        </button>
      </div>
    </form>
  );
}
