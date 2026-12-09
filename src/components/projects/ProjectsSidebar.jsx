import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Button from "../../ui/Button.jsx";

export default function ProjectsSidebar({
  onStartAddProject,
  projects,
  onSelectProject,
  selectedProjectId,
  onClose,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  function handleBack() {
    navigate("/dashboard", { replace: true });
    onClose?.();
  }

  return (
    <aside
      id="projects-sidebar"
      className="w-full min-h-full px-3 py-4 text-white bg-slate-800 sm:px-4 lg:px-6 lg:py-8"
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between gap-2 mb-5 lg:mb-8">
        <h2 className="text-sm font-bold uppercase text-slate-200 lg:text-lg">
          My Projects
        </h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close project sidebar"
          className="p-1 text-slate-400 transition-colors rounded-md cursor-pointer hover:text-white hover:bg-slate-700 lg:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>

      {/* Back to dashboard */}

      <button
        type="button"
        onClick={handleBack}
        aria-current={
          !selectedProjectId && location.pathname === "/dashboard"
            ? "page"
            : undefined
        }
        className={`flex items-center w-full gap-3 px-3 py-3 mb-5 text-sm text-left transition-colors duration-200 rounded-lg cursor-pointer ${
          location.pathname === "/dashboard"
            ? "bg-slate-700 text-white"
            : "text-slate-400 hover:text-white hover:bg-slate-700"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
        Overview
      </button>

      {/* Add Project Button */}
      <div className="text-sm">
        <Button
          onClick={onStartAddProject}
          className="w-full px-3 py-2 text-sm text-white rounded-md cursor-pointer bg-blue-500 lg:py-3 transition-all duration-300 ease-in-out hover:bg-blue-400 hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 motion-reduce:scale-100 motion-reduce:transition-none"
        >
          + Add Project
        </Button>
      </div>

      {/* Project Search */}
      <input
        type="search"
        aria-label="Search projects"
        placeholder="Search projects..."
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        className="w-full px-3 py-2 mt-4 text-xs text-white transition-all duration-200 border rounded-lg bg-slate-900 border-slate-700 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 lg:text-sm"
      />

      {/* Empty Search Results */}
      {filteredProjects.length === 0 && (
        <div className="mt-5 text-center">
          <p className="text-xs text-slate-400 lg:text-sm">
            {projects.length === 0
              ? "No projects yet."
              : "No matching projects found."}
          </p>

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-2 text-xs text-blue-400 transition-colors cursor-pointer hover:text-blue-300"
            >
              Clear search
            </button>
          )}
        </div>
      )}

      {/* Project List */}
      <ul className="mt-5 space-y-1 lg:mt-6 lg:space-y-2">
        {filteredProjects.map((project) => {
          const isSelected = project._id === selectedProjectId;

          return (
            <li key={project._id}>
              <button
                type="button"
                title={project.title}
                aria-current={isSelected ? "page" : undefined}
                onClick={() => {
                  onSelectProject(project._id);
                  onClose?.();
                }}
                className={`w-full truncate px-3 py-2.5 text-xs text-left border-l-2 rounded-md cursor-pointer transition-all duration-200 ease-in-out active:scale-[0.98] motion-reduce:transition-none motion-reduce:scale-100 lg:text-sm lg:py-3 ${
                  isSelected
                    ? "border-blue-500 bg-slate-700 text-white font-medium"
                    : "border-transparent text-slate-400 hover:bg-slate-700 hover:text-white"
                }`}
              >
                {project.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
