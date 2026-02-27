import React from "react";

const statusBadgeClass = (status) => {
  if (status === "Completed") return "badge badge-completed";
  if (status === "In Progress") return "badge badge-in-progress";
  return "badge badge-pending";
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <article className="task-card">
      <header className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={statusBadgeClass(task.status)}>{task.status}</span>
      </header>
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}
      <div className="task-meta">
        <span className="task-due-label">Due</span>
        <span className="task-due-date">
          {new Date(task.dueDate).toLocaleDateString()}
        </span>
      </div>
      <footer className="task-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </footer>
    </article>
  );
};

export default TaskCard;

