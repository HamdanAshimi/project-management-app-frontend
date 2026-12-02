import { useState, useEffect } from "react";
import { Outlet, useNavigate, useMatch } from "react-router-dom";
import toast from "react-hot-toast";

import ProjectsSidebar from "../components/projects/ProjectsSidebar.jsx";
import API from "../services/api.js";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const match = useMatch("/dashboard/projects/:projectId");
  const selectedProjectId = match?.params.projectId;

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  // Fetch projects from MongoDB
  useEffect(() => {
    let active = true;

    async function fetchProjects() {
      try {
        const response = await API.get("/projects");

        if (active) {
          setProjects(response.data.projects);
        }
      } catch (error) {
        if (active) {
          setLoadError("Failed to load projects.");
          toast.error(
            error.response?.data?.message || "Failed to load projects.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchProjects();

    return () => {
      active = false;
    };
  }, []);

  // Create project
  async function handleAddProject(projectData) {
    try {
      const response = await API.post("/projects", projectData);
      const newProject = response.data.project;

      setProjects((prevProjects) => [newProject, ...prevProjects]);

      toast.success("Project created successfully!");

      navigate(`/dashboard/projects/${newProject._id}`);
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create project.");
      return false;
    }
  }

  // Select project
  function handleSelectProject(id) {
    navigate(`/dashboard/projects/${id}`);
  }

  // Edit project
  async function handleEditProject(id, title, description) {
    if (!title.trim() || !description.trim()) {
      toast.error("Please fill in all fields.");
      return false;
    }

    try {
      const response = await API.put(`/projects/${id}`, {
        title: title.trim(),
        description: description.trim(),
      });

      const updatedProject = response.data.project;

      setProjects((prevProjects) =>
        prevProjects.map((project) =>
          project._id === id ? updatedProject : project,
        ),
      );

      toast.success("Project updated successfully!");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update project.");
      return false;
    }
  }

  // Delete project
  async function handleDeleteProject() {
    if (!selectedProjectId) return;

    try {
      await API.delete(`/projects/${selectedProjectId}`);

      setProjects((prevProjects) =>
        prevProjects.filter((project) => project._id !== selectedProjectId),
      );

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.projectId !== selectedProjectId),
      );

      toast.success("Project deleted successfully!");

      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete project.");
    }
  }

  // Tasks remain local for now
  function handleAddTask(text) {
    if (!selectedProjectId || !text.trim()) return;

    const newTask = {
      text: text.trim(),
      projectId: selectedProjectId,
      id: Math.random(),
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }

  function handleDeleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  function handleEditTask(id, newText) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task,
      ),
    );
  }

  if (loading) {
    return (
      <p className="mt-10 text-center text-slate-300">Loading projects...</p>
    );
  }

  if (loadError) {
    return (
      <div className="mt-10 text-center text-white">
        <p>{loadError}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 mt-4 bg-blue-500 rounded-md"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <main className="my-4 flex min-h-screen flex-row gap-3 md:my-8 md:gap-8">
      <ProjectsSidebar
        onStartAddProject={() => navigate("/dashboard/new-project")}
        projects={projects}
        onSelectProject={handleSelectProject}
        selectedProjectId={selectedProjectId}
      />

      <div className="min-w-0 flex-1">
        <Outlet
          context={{
            projectsState: {
              projects,
              tasks,
              selectedProjectId,
            },
            handleAddProject,
            handleSelectProject,
            handleDeleteProject,
            handleAddTask,
            handleDeleteTask,
            handleEditTask,
            handleEditProject,
          }}
        />
      </div>
    </main>
  );
}
