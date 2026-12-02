import { useState, useEffect } from "react";
import toast from "react-hot-toast";

import NewTask from "./NewTask.jsx";
import API from "../services/api.js";

export default function Tasks({ projectId }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [busy, setBusy] = useState(false);

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedText, setEditedText] = useState("");

  // Search, filter and sorting states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Fetch tasks belonging to the selected project
  useEffect(() => {
    const controller = new AbortController();

    async function fetchTasks() {
      try {
        const response = await API.get(`/projects/${projectId}/tasks`, {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setTasks(response.data.tasks);
          setLoadError("");
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            error.response?.data?.message || "Failed to load tasks.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchTasks();

    return () => controller.abort();
  }, [projectId, retryCount]);

  // Create task
  async function handleAddTask(text) {
    if (!text.trim() || busy) return false;

    try {
      setBusy(true);

      const response = await API.post(`/projects/${projectId}/tasks`, {
        text: text.trim(),
      });

      setTasks((prevTasks) => [response.data.task, ...prevTasks]);

      toast.success("Task added successfully!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add task.");

      return false;
    } finally {
      setBusy(false);
    }
  }

  // Start editing
  function handleEditClick(task) {
    setEditingTaskId(task._id);
    setEditedText(task.text);
  }

  // Update task
  async function handleSaveEdit(id) {
    if (busy) return;

    if (!editedText.trim()) {
      toast.error("Task cannot be empty.");
      return;
    }

    try {
      setBusy(true);

      const response = await API.put(`/projects/${projectId}/tasks/${id}`, {
        text: editedText.trim(),
      });

      setTasks((prevTasks) =>
        prevTasks.map((task) => (task._id === id ? response.data.task : task)),
      );

      setEditingTaskId(null);
      setEditedText("");

      toast.success("Task updated successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update task.");
    } finally {
      setBusy(false);
    }
  }

  // Cancel editing
  function handleCancelEdit() {
    setEditingTaskId(null);
    setEditedText("");
  }

  // Delete task
  async function handleDeleteTask(id) {
    if (busy) return;

    try {
      setBusy(true);

      await API.delete(`/projects/${projectId}/tasks/${id}`);

      setTasks((prevTasks) => prevTasks.filter((task) => task._id !== id));

      if (editingTaskId === id) {
        handleCancelEdit();
      }

      toast.success("Task deleted successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete task.");
    } finally {
      setBusy(false);
    }
  }

  // Toggle task completion
  async function handleToggleTask(id, completed) {
    if (busy) return;

    try {
      setBusy(true);

      const response = await API.put(`/projects/${projectId}/tasks/${id}`, {
        completed,
      });

      setTasks((prevTasks) =>
        prevTasks.map((task) => (task._id === id ? response.data.task : task)),
      );

      toast.success(completed ? "Task completed!" : "Task reopened!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update task status.",
      );
    } finally {
      setBusy(false);
    }
  }

  // Reset search, filtering and sorting
  function handleResetFilters() {
    setSearchQuery("");
    setStatusFilter("all");
    setSortBy("newest");
  }

  // Calculate project progress
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((task) => task.completed).length;

  const pendingTasks = totalTasks - completedTasks;

  const progress =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  // Filter and sort tasks
  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch = task.text
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "completed" && task.completed) ||
        (statusFilter === "pending" && !task.completed);

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);

        case "alphabetical":
          return a.text.localeCompare(b.text);

        case "reverse-alphabetical":
          return b.text.localeCompare(a.text);

        case "newest":
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  const hasActiveFilters =
    searchQuery !== "" || statusFilter !== "all" || sortBy !== "newest";

  return (
    <section className="w-full min-w-0">
      <h2 className="mb-4 text-2xl font-bold text-white">Tasks</h2>

      {loading ? (
        <p className="text-slate-400">Loading tasks...</p>
      ) : loadError ? (
        <div>
          <p className="text-red-400">{loadError}</p>

          <button
            onClick={() => {
              setLoading(true);
              setLoadError("");
              setRetryCount((count) => count + 1);
            }}
            className="px-3 py-2 mt-3 text-white bg-blue-500 rounded-md hover:bg-blue-400"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          {/* Project progress */}
          <div className="p-4 mb-6 border rounded-lg border-slate-700 bg-slate-800">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-300">
                Project Progress
              </h3>

              <span className="text-sm font-bold text-blue-400">
                {progress}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Project progress"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-full h-2 overflow-hidden rounded-full bg-slate-700"
            >
              <div
                className="h-full transition-all duration-300 rounded-full bg-blue-500"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <p className="mt-3 text-xs text-slate-400">
              {completedTasks} of {totalTasks} tasks completed
            </p>
          </div>

          {/* Task statistics */}
          <div className="grid grid-cols-3 gap-2 mb-6 sm:gap-3">
            <div className="p-3 border rounded-lg border-slate-700 bg-slate-800">
              <p className="text-xs text-slate-400 sm:text-sm">Total</p>

              <p className="mt-1 text-xl font-bold text-white sm:text-2xl">
                {totalTasks}
              </p>
            </div>

            <div className="p-3 border rounded-lg border-slate-700 bg-slate-800">
              <p className="text-xs text-slate-400 sm:text-sm">Pending</p>

              <p className="mt-1 text-xl font-bold text-yellow-400 sm:text-2xl">
                {pendingTasks}
              </p>
            </div>

            <div className="p-3 border rounded-lg border-slate-700 bg-slate-800">
              <p className="text-xs text-slate-400 sm:text-sm">Completed</p>

              <p className="mt-1 text-xl font-bold text-green-400 sm:text-2xl">
                {completedTasks}
              </p>
            </div>
          </div>

          {/* Create new task */}
          <NewTask onAdd={handleAddTask} disabled={busy} />

          {/* Search and filter controls */}
          <div className="mt-6 space-y-4">
            {/* Search input */}
            <div className="flex items-center gap-2">
              <input
                type="search"
                aria-label="Search tasks"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="flex-1 min-w-0 px-3 py-2 text-sm text-white border rounded-lg bg-slate-800 border-slate-700 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />

              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="px-3 py-2 text-sm text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Status filter and sorting */}
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                aria-label="Filter tasks by status"
                className="px-3 py-2 text-sm text-white border rounded-lg bg-slate-800 border-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Tasks ({totalTasks})</option>

                <option value="pending">Pending ({pendingTasks})</option>

                <option value="completed">Completed ({completedTasks})</option>
              </select>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Sort tasks"
                className="px-3 py-2 text-sm text-white border rounded-lg bg-slate-800 border-slate-700 focus:outline-none focus:border-blue-500"
              >
                <option value="newest">Newest First</option>

                <option value="oldest">Oldest First</option>

                <option value="alphabetical">Name: A-Z</option>

                <option value="reverse-alphabetical">Name: Z-A</option>
              </select>

              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {/* Results count */}
            <p className="text-xs text-slate-400">
              Showing {filteredTasks.length} of {totalTasks} tasks
            </p>
          </div>

          {/* Empty state */}
          {filteredTasks.length === 0 && (
            <div className="p-6 mt-6 text-center border rounded-lg border-slate-700">
              <p className="text-slate-300">
                {totalTasks === 0
                  ? "This project does not have any tasks yet."
                  : "No matching tasks found."}
              </p>

              <p className="mt-2 text-xs text-slate-500">
                {totalTasks === 0
                  ? "Add a new task to get started."
                  : "Try changing your search or filters."}
              </p>

              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="mt-3 text-sm text-blue-400 hover:text-blue-300"
                >
                  Reset Filters
                </button>
              )}
            </div>
          )}

          {/* Task list */}
          {filteredTasks.length > 0 && (
            <ul className="mt-6 space-y-3">
              {filteredTasks.map((task) => (
                <li
                  key={task._id}
                  className={`flex flex-wrap items-center gap-3 p-3 border rounded-lg sm:flex-nowrap sm:p-4 ${
                    task.completed
                      ? "border-slate-700 bg-slate-800/50"
                      : "border-slate-700 bg-slate-800"
                  }`}
                >
                  {/* Completion checkbox */}
                  <input
                    type="checkbox"
                    checked={Boolean(task.completed)}
                    disabled={busy}
                    aria-label={`Mark ${task.text} as ${
                      task.completed ? "pending" : "completed"
                    }`}
                    onChange={(event) =>
                      handleToggleTask(task._id, event.target.checked)
                    }
                    className="w-5 h-5 cursor-pointer shrink-0 accent-blue-500 disabled:cursor-not-allowed"
                  />

                  {/* Task text or editing input */}
                  {editingTaskId === task._id ? (
                    <input
                      value={editedText}
                      disabled={busy}
                      aria-label="Edit task"
                      onChange={(event) => setEditedText(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();

                          handleSaveEdit(task._id);
                        }

                        if (event.key === "Escape" && !busy) {
                          handleCancelEdit();
                        }
                      }}
                      className="flex-1 min-w-0 px-2 py-2 text-sm text-white border rounded border-slate-600 bg-slate-900 focus:border-blue-500 focus:outline-none sm:text-base"
                    />
                  ) : (
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm wrap-break-word sm:text-base ${
                          task.completed
                            ? "line-through text-slate-500"
                            : "text-slate-200"
                        }`}
                      >
                        {task.text}
                      </p>

                      <span
                        className={`inline-block mt-1 text-xs ${
                          task.completed ? "text-green-400" : "text-yellow-400"
                        }`}
                      >
                        {task.completed ? "Completed" : "Pending"}
                      </span>
                    </div>
                  )}

                  {/* Task actions */}
                  <div className="flex items-center gap-2 ml-auto shrink-0">
                    {editingTaskId === task._id ? (
                      <>
                        <button
                          disabled={busy}
                          onClick={() => handleSaveEdit(task._id)}
                          className="px-3 py-2 text-xs text-white bg-green-600 rounded-md hover:bg-green-500 disabled:opacity-50"
                        >
                          Save
                        </button>

                        <button
                          disabled={busy}
                          onClick={handleCancelEdit}
                          className="px-2 py-2 text-xs text-slate-400 hover:text-white disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        disabled={busy}
                        onClick={() => handleEditClick(task)}
                        className="px-3 py-2 text-xs text-white bg-blue-500 rounded-md hover:bg-blue-400 disabled:opacity-50"
                      >
                        Edit
                      </button>
                    )}

                    <button
                      disabled={busy}
                      onClick={() => handleDeleteTask(task._id)}
                      className="px-3 py-2 text-xs rounded-md text-slate-400 hover:text-red-400 hover:bg-red-500/10 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
