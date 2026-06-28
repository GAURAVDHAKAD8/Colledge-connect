import "./Toast.css";

export default function Toast({ toasts }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.type}`}>
          <span className="toast__dot" />
          <span className="toast__text">{t.message}</span>
        </div>
      ))}
    </div>
  );
}
