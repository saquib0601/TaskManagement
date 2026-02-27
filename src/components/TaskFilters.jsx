import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectTasksState,
  setFilterStatus,
  setSortBy,
} from "../store/tasksSlice.js";

const TaskFilters = () => {
  const dispatch = useDispatch();
  const { filterStatus, sortBy } = useSelector(selectTasksState);

  return (
    <section className="filters-bar">
      <div className="filters-left">
        <label className="filter-group">
          <span>Status</span>
          <select
            value={filterStatus}
            onChange={(e) => dispatch(setFilterStatus(e.target.value))}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        <label className="filter-group">
          <span>Sort by</span>
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
          >
            <option value="dueDateAsc">Due date ↑</option>
            <option value="dueDateDesc">Due date ↓</option>
          </select>
        </label>
      </div>
    </section>
  );
};

export default TaskFilters;

