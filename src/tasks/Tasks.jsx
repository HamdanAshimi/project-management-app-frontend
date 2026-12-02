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

  return (
    <section>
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
            className="px-3 py-2 mt-3 text-white bg-blue-500 rounded-md"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          <NewTask onAdd={handleAddTask} disabled={busy} />

          {tasks.length === 0 && (
            <p className="my-4 text-slate-400">
              This project does not have any task yet.
            </p>
          )}

          {tasks.length > 0 && (
            <ul className="p-4 mt-8 rounded-md bg-slate-900">
              {tasks.map((task) => (
                <li
                  key={task._id}
                  className="flex items-center gap-2 my-4 text-slate-300 sm:gap-4"
                >
                  {editingTaskId === task._id ? (
                    <input
                      value={editedText}
                      disabled={busy}
                      onChange={(event) => setEditedText(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          handleSaveEdit(task._id);
                        }

                        if (event.key === "Escape" && !busy) {
                          handleCancelEdit();
                        }
                      }}
                      className="flex-1 min-w-0 px-2 py-2 text-sm text-white border rounded border-slate-700 bg-slate-800 focus:border-blue-500 focus:outline-none sm:text-base"
                    />
                  ) : (
                    <span className="flex-1 min-w-0 text-sm wrap-break-word sm:text-base">
                      {task.text}
                    </span>
                  )}

                  <div className="flex items-center gap-2 shrink-0">
                    {editingTaskId === task._id ? (
                      <>
                        <button
                          disabled={busy}
                          onClick={() => handleSaveEdit(task._id)}
                          className="px-3 py-2 text-xs text-white bg-green-500 rounded-md hover:bg-green-400 disabled:opacity-50"
                        >
                          Save
                        </button>

                        <button
                          disabled={busy}
                          onClick={handleCancelEdit}
                          className="px-2 py-2 text-xs text-slate-400 hover:text-white"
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
                      className="px-3 py-2 text-xs rounded-md text-slate-400 hover:text-red-400 disabled:opacity-50"
                    >
                      Clear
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
