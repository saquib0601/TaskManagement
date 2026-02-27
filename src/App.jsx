import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import {
  addTask,
  deleteTask,
  setFilterStatus,
  updateTask,
} from "./store/tasksSlice.js";
import TaskSummary from "./components/TaskSummary.jsx";
import TaskFilters from "./components/TaskFilters.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskForm from "./components/TaskForm.jsx";
import { selectVisibleTasks } from "./store/tasksSlice.js";
import { useSelector } from "react-redux";

const CompletedTasksView = ({ onEditTask, onDeleteTask }) => {
  const allVisible = useSelector(selectVisibleTasks);
  const completed = allVisible.filter((t) => t.status === "Completed");

  if (!completed.length) {
    return (
      <div className="empty-state">
        <p>No completed tasks yet.</p>
      </div>
    );
  }

  return (
    <section className="tasks-grid">
      {completed.map((task) => (
        <TaskList
          key={task.id}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </section>
  );
};

const App = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const openNewTaskForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleSubmitTask = (taskData) => {
    if (editingTask) {
      dispatch(
        updateTask({
          id: editingTask.id,
          updates: taskData,
        })
      );
    } else {
      dispatch(addTask(taskData));
    }
    closeForm();
  };

  const handleDeleteTask = (id) => {
    // eslint-disable-next-line no-restricted-globals
    const confirmed = window.confirm("Are you sure you want to delete this?");
    if (confirmed) {
      dispatch(deleteTask(id));
    }
  };

  const isCompletedRoute = location.pathname === "/completed";

  React.useEffect(() => {
    if (isCompletedRoute) {
      dispatch(setFilterStatus("Completed"));
    } else {
      dispatch(setFilterStatus("All"));
    }
  }, [isCompletedRoute, dispatch]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1 className="app-title">Task Management Dashboard</h1>
          <p className="app-subtitle">
            Track tasks, stay organized, and never miss a deadline.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={openNewTaskForm}
        >
          + New Task
        </button>
      </header>

      <nav className="tabs-nav">
        <Link
          to="/"
          className={`tab-link ${
            location.pathname === "/" ? "tab-link-active" : ""
          }`}
        >
          All Tasks
        </Link>
        <Link
          to="/completed"
          className={`tab-link ${
            location.pathname === "/completed" ? "tab-link-active" : ""
          }`}
        >
          Completed Tasks
        </Link>
      </nav>

      <main className="app-main">
        <TaskSummary />
        <TaskFilters />

        <Routes>
          <Route
            path="/"
            element={
              <TaskList
                onEditTask={openEditForm}
                onDeleteTask={handleDeleteTask}
              />
            }
          />
          <Route
            path="/completed"
            element={
              <TaskList
                onEditTask={openEditForm}
                onDeleteTask={handleDeleteTask}
              />
            }
          />
        </Routes>
      </main>

      <TaskForm
        isOpen={isFormOpen}
        initialTask={editingTask}
        onClose={closeForm}
        onSubmit={handleSubmitTask}
      />
    </div>
  );
};

export default App;

