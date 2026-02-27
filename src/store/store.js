import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./tasksSlice.js";

const loadTasks = () => {
  if (typeof window === "undefined") return undefined;
  try {
    const stored = window.localStorage.getItem("task-dashboard-tasks");
    if (!stored) return undefined;
    const tasks = JSON.parse(stored);
    if (!Array.isArray(tasks)) return undefined;
    return {
      tasks: {
        tasks,
        filterStatus: "All",
        sortBy: "dueDateAsc",
      },
    };
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
  preloadedState: loadTasks(),
});

if (typeof window !== "undefined") {
  store.subscribe(() => {
    const state = store.getState();
    window.localStorage.setItem(
      "task-dashboard-tasks",
      JSON.stringify(state.tasks.tasks)
    );
  });
}

