import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useAuth from "../components/auth/hooks/useAuth.js";
import API from "../services/api.js";
import Loading from "../ui/Loading.jsx";

export default function DashboardOverview() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Fetch dashboard statistics
  useEffect(() => {
    const controller = new AbortController();

    async function fetchOverview() {
      try {
        const response = await API.get("/projects/overview", {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setOverview(response.data);
          setLoadError("");
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            error.response?.data?.message || "Failed to load dashboard.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchOverview();

    return () => controller.abort();
  }, [retryCount]);

  // Loading state
  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="space-y-6 animate-pulse motion-reduce:animate-none"
      >
        <p className="sr-only">Loading dashboard overview...</p>

        {/* Welcome section skeleton */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="w-36 h-3 rounded bg-slate-800" />
            <div className="w-48 h-8 rounded-lg bg-slate-800" />
            <div className="w-64 h-4 rounded bg-slate-800" />
          </div>

          <div className="w-32 h-11 rounded-lg bg-slate-800" />
        </div>

        {/* Statistics cards skeleton */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-28 p-5 border rounded-xl bg-slate-800 border-slate-700"
            >
              <div className="w-24 h-3 rounded bg-slate-700" />
              <div className="w-14 h-9 mt-4 rounded bg-slate-700" />
            </div>
          ))}
        </div>

        {/* Overall progress skeleton */}
        <div className="p-5 border rounded-xl bg-slate-800 border-slate-700 sm:p-6">
          <div className="w-48 h-5 rounded bg-slate-700" />
          <div className="w-64 h-3 mt-3 rounded bg-slate-700" />

          <div className="flex flex-col items-center gap-6 mt-6 sm:flex-row sm:gap-10">
            <div className="w-36 h-36 rounded-full shrink-0 bg-slate-700 sm:w-40 sm:h-40" />

            <div className="w-full space-y-5 sm:flex-1">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center justify-between">
                  <div className="w-32 h-4 rounded bg-slate-700" />
                  <div className="w-8 h-4 rounded bg-slate-700" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent projects skeleton */}
        <div>
          <div className="w-36 h-5 rounded bg-slate-800" />
          <div className="w-56 h-3 mt-3 rounded bg-slate-800" />

          <div className="grid gap-4 mt-5 xl:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-32 p-5 border rounded-xl bg-slate-800 border-slate-700"
              >
                <div className="flex justify-between gap-3">
                  <div className="w-32 h-4 rounded bg-slate-700" />
                  <div className="w-10 h-4 rounded bg-slate-700" />
                </div>

                <div className="w-full h-2 mt-6 rounded-full bg-slate-700" />

                <div className="w-40 h-3 mt-4 rounded bg-slate-700" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (loadError) {
    return (
      <div className="p-8 text-center border rounded-xl border-slate-700">
        <p className="text-red-400">{loadError}</p>

        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setLoadError("");
            setRetryCount((count) => count + 1);
          }}
          className="px-4 py-2 mt-4 text-sm text-white bg-blue-500 rounded-md cursor-pointer hover:bg-blue-400"
        >
          Retry
        </button>
      </div>
    );
  }

  // Validate dashboard response
  if (!overview?.stats || !Array.isArray(overview.recentProjects)) {
    return <Loading message="Preparing dashboard..." />;
  }

  const { stats, recentProjects } = overview;

  const firstName = user?.fullName?.trim().split(/\s+/)[0] || "User";

  const statCards = [
    {
      label: "Total Projects",
      value: stats.totalProjects,
      color: "text-blue-400",
    },
    {
      label: "Total Tasks",
      value: stats.totalTasks,
      color: "text-purple-400",
    },
    {
      label: "Pending Tasks",
      value: stats.pendingTasks,
      color: "text-yellow-400",
    },
    {
      label: "Completed Tasks",
      value: stats.completedTasks,
      color: "text-green-400",
    },
  ];

  return (
    <section className="w-full max-w-6xl mx-auto space-y-8">
      {/* Welcome section */}
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-medium tracking-wider text-blue-400 uppercase">
            Workspace / Overview
          </p>

          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Welcome back, {firstName}!
          </h1>

          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Here's an overview of your projects and tasks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/dashboard/new-project")}
          className="px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 bg-blue-500 rounded-lg cursor-pointer hover:bg-blue-400 active:scale-95"
        >
          + New Project
        </button>
      </header>

      {/* Statistics cards */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="p-4 transition-colors duration-200 border rounded-xl bg-slate-800 border-slate-700 hover:border-slate-500 sm:p-5"
          >
            <p className="text-xs font-medium text-slate-400 sm:text-sm">
              {stat.label}
            </p>

            <p className={`mt-3 text-3xl font-bold sm:text-4xl ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Overall progress */}
      <div className="p-5 border rounded-xl bg-slate-800 border-slate-700 sm:p-6">
        <h2 className="text-lg font-semibold text-white">
          Overall Task Progress
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Track your completion rate across all projects.
        </p>

        <div className="flex flex-col items-center gap-6 mt-6 sm:flex-row sm:gap-10">
          {/* Circular progress chart */}
          <div
            role="progressbar"
            aria-label="Overall task progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={stats.overallProgress}
            className="relative flex items-center justify-center w-36 h-36 rounded-full shrink-0 sm:w-40 sm:h-40"
            style={{
              background: `conic-gradient(
                #3b82f6 0% ${stats.overallProgress}%,
                #334155 ${stats.overallProgress}% 100%
              )`,
            }}
          >
            <div className="absolute flex flex-col items-center justify-center rounded-full inset-3 bg-slate-800">
              <span className="text-3xl font-bold text-white">
                {stats.overallProgress}%
              </span>

              <span className="text-xs text-slate-400">Completed</span>
            </div>
          </div>

          {/* Progress details */}
          <div className="w-full space-y-4 sm:flex-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-sm text-slate-300">Completed Tasks</span>
              </div>

              <span className="font-semibold text-white">
                {stats.completedTasks}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-slate-600" />
                <span className="text-sm text-slate-300">Pending Tasks</span>
              </div>

              <span className="font-semibold text-white">
                {stats.pendingTasks}
              </span>
            </div>

            <div className="pt-3 border-t border-slate-700">
              <p className="text-sm text-slate-400">
                {stats.completedTasks} of {stats.totalTasks} tasks completed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent projects */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-white">Recent Projects</h2>

          <p className="mt-1 text-sm text-slate-400">
            Continue working on your latest projects.
          </p>
        </div>

        {recentProjects.length === 0 ? (
          <div className="p-8 text-center border border-dashed rounded-xl border-slate-700">
            <h3 className="font-medium text-white">No projects yet</h3>

            <p className="mt-2 text-sm text-slate-400">
              Create your first project to get started.
            </p>

            <button
              type="button"
              onClick={() => navigate("/dashboard/new-project")}
              className="px-4 py-2 mt-5 text-sm text-white bg-blue-500 rounded-lg cursor-pointer hover:bg-blue-400"
            >
              Create Project
            </button>
          </div>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {recentProjects.map((project) => (
              <button
                key={project._id}
                type="button"
                onClick={() => navigate(`/dashboard/projects/${project._id}`)}
                className="p-5 text-left transition-all duration-200 border rounded-xl cursor-pointer bg-slate-800 border-slate-700 hover:border-blue-500 hover:bg-slate-800/70"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="min-w-0 font-semibold text-white truncate">
                    {project.title}
                  </h3>

                  <span
                    className={`text-sm font-semibold ${
                      project.progress === 100
                        ? "text-green-400"
                        : "text-blue-400"
                    }`}
                  >
                    {project.progress}%
                  </span>
                </div>

                <div className="w-full h-2 mt-5 overflow-hidden rounded-full bg-slate-700">
                  <div
                    className={`h-full transition-all duration-300 rounded-full ${
                      project.progress === 100 ? "bg-green-500" : "bg-blue-500"
                    }`}
                    style={{
                      width: `${project.progress}%`,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 mt-3">
                  <p className="text-xs text-slate-400">
                    {project.completedTasks} of {project.totalTasks} tasks
                    completed
                  </p>

                  <span className="text-xs text-blue-400">View →</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
