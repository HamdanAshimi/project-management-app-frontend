import { useNavigate, useOutletContext, useParams } from "react-router-dom";

import DashboardOverview from "./DashboardOverview.jsx";
import SelectedProject from "../components/projects/SelectedProject.jsx";

export default function Dashboard() {
  const navigate = useNavigate();
  const { projectId } = useParams();

  const { projectsState, handleDeleteProject, handleEditProject } =
    useOutletContext();

  // Display overview when no project is selected
  if (!projectId) {
    return <DashboardOverview />;
  }

  const selectedProject = projectsState.projects.find(
    (project) => project._id === projectId,
  );

  // Handle invalid or deleted project
  if (!selectedProject) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-bold text-white">Project not found</h2>

        <p className="mt-2 text-sm text-slate-400">
          This project may have been deleted or does not exist.
        </p>

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="px-4 py-2 mt-5 text-sm text-white bg-blue-500 rounded-lg cursor-pointer hover:bg-blue-400"
        >
          Back to Overview
        </button>
      </div>
    );
  }

  // Display selected project
  return (
    <div className="w-full min-w-0">
      <SelectedProject
        key={selectedProject._id}
        project={selectedProject}
        onDelete={handleDeleteProject}
        onEditProject={handleEditProject}
      />
    </div>
  );
}
