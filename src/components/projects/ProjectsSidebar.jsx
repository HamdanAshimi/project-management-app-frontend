import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../ui/Button.jsx";

export default function ProjectsSidebar({
  onStartAddProject,
  projects,
  onSelectProject,
  selectedProjectId,
}) {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  return (
    <aside className="w-40 shrink-0 rounded-r-xl bg-slate-800 px-3 py-6 text-white md:w-72 md:min-h-screen md:px-8 md:py-16">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between gap-2 mb-6 md:mb-8">
        <h2 className="text-sm font-bold uppercase md:text-xl text-slate-200">
          My Projects
        </h2>

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="px-1 py-1 text-xs transition-colors duration-200 cursor-pointer text-slate-400 hover:text-white md:px-2 md:text-sm"
        >
          ← Back
        </button>
      </div>

      {/* Add Project Button */}
      <div className="text-sm md:text-base">
        <Button
          onClick={onStartAddProject}
          className="w-full px-3 py-2 text-white rounded-md cursor-pointer bg-blue-500 sm:px-4 lg:py-3 transition-all duration-300 ease-in-out hover:bg-blue-400 hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 motion-reduce:scale-100 motion-reduce:transition-none"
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
        className="w-full px-3 py-2 mt-4 text-sm text-white transition-all duration-200 border rounded-lg bg-slate-900 border-slate-700 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
      />

      {/* Empty Search Results */}
      {filteredProjects.length === 0 && (
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-400">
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
      <ul className="mt-6 space-y-2 md:mt-8">
        {filteredProjects.map((project) => {
          const isSelected = project._id === selectedProjectId;

          return (
            <li key={project._id}>
              <button
                type="button"
                title={project.title}
                aria-current={isSelected ? "page" : undefined}
                onClick={() => onSelectProject(project._id)}
                className={`w-full truncate px-3 py-3 text-sm text-left border-l-2 rounded-md cursor-pointer transition-all duration-200 ease-in-out active:scale-[0.98] motion-reduce:transition-none motion-reduce:scale-100 md:text-base ${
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
