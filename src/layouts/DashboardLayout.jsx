import { useState, useEffect } from "react";
import { Outlet, useNavigate, useMatch } from "react-router-dom";
import toast from "react-hot-toast";

import DashboardHeader from "./DashboardHeader.jsx";
import Loading from "../ui/Loading.jsx";
import ProjectsSidebar from "../components/projects/ProjectsSidebar.jsx";
import API from "../services/api.js";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const match = useMatch("/dashboard/projects/:projectId");
  const selectedProjectId = match?.params.projectId;

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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

      toast.success("Project deleted successfully!");

      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete project.");
    }
  }

  // Tasks remain local for now

  if (loading) {
    return <Loading fullScreen message="Loading your projects..." />;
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
    <div className="flex flex-col min-h-screen bg-slate-900">
      <DashboardHeader
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        isSidebarOpen={isSidebarOpen}
      />

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <main className="flex flex-1 min-w-0 lg:gap-8">
        {/* Responsive sidebar */}
        <div
          className={`fixed inset-y-0 left-0 z-50
          w-52 max-w-[80vw] sm:w-60 lg:w-72
          overflow-y-auto bg-slate-800
          shadow-xl lg:shadow-none
          transition-transform duration-300 ease-in-out
          motion-reduce:transition-none
          lg:static lg:translate-x-0 lg:shrink-0
          ${
            isSidebarOpen
              ? "translate-x-0"
              : "-translate-x-full invisible lg:visible"
          }`}
        >
          <ProjectsSidebar
            onStartAddProject={() => {
              setIsSidebarOpen(false);
              navigate("/dashboard/new-project");
            }}
            projects={projects}
            onSelectProject={handleSelectProject}
            selectedProjectId={selectedProjectId}
            onClose={() => setIsSidebarOpen(false)}
          />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0 px-4 py-6 md:px-6">
          <Outlet
            context={{
              projectsState: {
                projects,
                selectedProjectId,
              },
              handleAddProject,
              handleSelectProject,
              handleDeleteProject,
              handleEditProject,
            }}
          />
        </div>
      </main>
    </div>
  );
}
