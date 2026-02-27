import React from "react";
import { useSelector } from "react-redux";
import { selectSummary } from "../store/tasksSlice.js";

const TaskSummary = () => {
  const summary = useSelector(selectSummary);

  return (
    <section className="summary-card">
      <div>
        <h2 className="summary-title">Task Overview</h2>
        <p className="summary-subtitle">
          Quick snapshot of your current workload.
        </p>
      </div>
      <div className="summary-grid">
        <div className="summary-pill pending">
          <span className="summary-label">Pending</span>
          <span className="summary-value">{summary.Pending}</span>
        </div>
        <div className="summary-pill in-progress">
          <span className="summary-label">In Progress</span>
          <span className="summary-value">{summary["In Progress"]}</span>
        </div>
        <div className="summary-pill completed">
          <span className="summary-label">Completed</span>
          <span className="summary-value">{summary.Completed}</span>
        </div>
      </div>
    </section>
  );
};

export default TaskSummary;

