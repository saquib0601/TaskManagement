import { createSlice, nanoid } from "@reduxjs/toolkit";

const STATUSES = ["Pending", "In Progress", "Completed"];

const loadInitialState = () => {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem("task-dashboard-tasks");
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
};

const initialState = {
  tasks: loadInitialState(),
  filterStatus: "All",
  sortBy: "dueDateAsc",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.tasks.push(action.payload);
      },
      prepare(task) {
        return {
          payload: {
            id: nanoid(),
            title: task.title,
            description: task.description || "",
            status: task.status || "Pending",
            dueDate: task.dueDate,
          },
        };
      },
    },
    updateTask(state, action) {
      const { id, updates } = action.payload;
      const index = state.tasks.findIndex((t) => t.id === id);
      if (index !== -1) {
        state.tasks[index] = { ...state.tasks[index], ...updates };
      }
    },
    deleteTask(state, action) {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    setFilterStatus(state, action) {
      state.filterStatus = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    hydrateFromStorage(state, action) {
      state.tasks = action.payload || [];
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  setFilterStatus,
  setSortBy,
  hydrateFromStorage,
} = tasksSlice.actions;

export const selectTasksState = (state) => state.tasks;

export const selectVisibleTasks = (state) => {
  const { tasks, filterStatus, sortBy } = state.tasks;
  let filtered = tasks;

  if (filterStatus && filterStatus !== "All") {
    filtered = filtered.filter((t) => t.status === filterStatus);
  }

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "dueDateAsc") {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (sortBy === "dueDateDesc") {
      return new Date(b.dueDate) - new Date(a.dueDate);
    }
    return 0;
  });

  return sorted;
};

export const selectSummary = (state) => {
  const { tasks } = state.tasks;
  return STATUSES.reduce(
    (acc, status) => {
      acc[status] = tasks.filter((t) => t.status === status).length;
      return acc;
    },
    { Pending: 0, "In Progress": 0, Completed: 0 }
  );
};

export default tasksSlice.reducer;

