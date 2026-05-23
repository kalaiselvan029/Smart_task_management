export default function TaskCard({ task, onDelete, onUpdate }) {
  return (
    <div className="task-card">
      <div className="task-header">
        <h3>{task.title}</h3>

        <span
          className={
            task.status === "completed"
              ? "status completed"
              : "status pending"
          }
        >
          {task.status}
        </span>
      </div>

      <div className="task-actions">

        {task.status === "pending" && (
          <button
            className="complete-btn"
            onClick={() => onUpdate(task.id, task.status)}
          >
            ✅ Complete
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          🗑 Delete
        </button>

      </div>
    </div>
  );
}