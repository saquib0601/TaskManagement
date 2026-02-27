import React from "react";
import { useSelector } from "react-redux";
import { selectVisibleTasks } from "../store/tasksSlice.js";
import TaskCard from "./TaskCard.jsx";

const TaskList = ({ onEditTask, onDeleteTask }) => {
  const tasks = useSelector(selectVisibleTasks);

  if (!tasks.length) {
    return (
      <div className="empty-state">
        <p>No tasks to show yet. Try adding one!</p>
      </div>
    );
  }

  return (
    <section className="tasks-grid">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEditTask}
          onDelete={onDeleteTask}
        />
      ))}
    </section>
  );
};

export default TaskList;

