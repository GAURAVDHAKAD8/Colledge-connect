import { useState, useEffect, useCallback, useRef } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import FilterBar from "./components/FilterBar";
import Toast from "./components/Toast";
import "./App.css";

const STATUS_CYCLE = { todo: "in-progress", "in-progress": "done", done: "todo" };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: "", priority: "", sortBy: "createdAt" });
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  const pushToast = useCallback((message, type = "info") => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      params.sortBy = filters.sortBy;
      const res = await getTasks(params);
      setTasks(res.data.data);
    } catch (err) {
      setError("Could not reach the server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreate = async (data) => {
    try {
      const res = await createTask(data);
      setTasks((prev) => [res.data.data, ...prev]);
      setFormOpen(false);
      pushToast("Task added", "success");
    } catch (err) {
      pushToast(err.response?.data?.message || "Could not add task", "error");
    }
  };

  const handleUpdate = async (data) => {
    try {
      const res = await updateTask(editingTask._id, data);
      setTasks((prev) => prev.map((t) => (t._id === editingTask._id ? res.data.data : t)));
      setEditingTask(null);
      setFormOpen(false);
      pushToast("Task updated", "success");
    } catch (err) {
      pushToast(err.response?.data?.message || "Could not update task", "error");
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await deleteTask(task._id);
      setTasks((prev) => prev.filter((t) => t._id !== task._id));
      pushToast("Task deleted", "info");
    } catch (err) {
      pushToast("Could not delete task", "error");
    }
  };

  const handleCycleStatus = async (task) => {
    const nextStatus = STATUS_CYCLE[task.status];
    try {
      const res = await updateTask(task._id, { status: nextStatus });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? res.data.data : t)));
    } catch (err) {
      pushToast("Could not update status", "error");
    }
  };

  const openCreateForm = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__brand">
          <span className="app__brand-mark" />
          <h1>Stack</h1>
        </div>
        <p className="app__tagline">A task tracker that doesn't get in your way.</p>
      </header>

      <main className="app__main">
        <div className="app__toolbar">
          <button className="btn btn--accent" onClick={openCreateForm} disabled={formOpen && !editingTask}>
            + New task
          </button>
        </div>

        <TaskForm
          isOpen={formOpen}
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onCancel={closeForm}
          initialData={editingTask}
        />

        <FilterBar filters={filters} onChange={setFilters} taskCount={tasks.length} />

        {loading && <p className="app__state-msg">Loading tasks...</p>}
        {!loading && error && <p className="app__state-msg app__state-msg--error">{error}</p>}
        {!loading && !error && tasks.length === 0 && (
          <p className="app__state-msg">No tasks yet. Add your first one above.</p>
        )}

        {!loading && !error && (
          <div className="task-stack">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEditForm}
                onDelete={handleDelete}
                onCycleStatus={handleCycleStatus}
              />
            ))}
          </div>
        )}
      </main>

      <Toast toasts={toasts} />
    </div>
  );
}
