import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import useAuth from "../components/auth/hooks/useAuth.js";

export default function DashboardHeader({ onToggleSidebar, isSidebarOpen }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  function handleLogout() {
    logout();
    toast.success("Logged out successfully!");
    navigate("/", { replace: true });
  }

  function handleSettings() {
    setIsProfileOpen(false);
    navigate("/dashboard/settings");
  }

  const initials =
    user?.fullName
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((name) => name[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <header className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-700 bg-slate-900 md:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle project sidebar"
          aria-expanded={isSidebarOpen}
          aria-controls="projects-sidebar"
          className="p-2 text-white rounded-md hover:bg-slate-800 lg:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 6h16" />
            <path d="M4 12h16" />
            <path d="M4 18h16" />
          </svg>
        </button>

        <div>
          <h1 className="text-lg font-bold text-white sm:text-xl">
            Project Manager
          </h1>

          <p className="hidden text-sm text-slate-400 sm:block">
            Manage your projects and tasks
          </p>
        </div>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => setIsProfileOpen((prev) => !prev)}
          aria-expanded={isProfileOpen}
          aria-haspopup="menu"
          className="flex items-center gap-3 p-2 transition rounded-lg cursor-pointer hover:bg-slate-800"
        >
          <div className="flex items-center justify-center w-10 h-10 font-semibold text-white bg-blue-500 rounded-full">
            {initials}
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-white">{user?.fullName}</p>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`text-slate-400 transition-transform ${
              isProfileOpen ? "rotate-180" : ""
            }`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        {isProfileOpen && (
          <div
            role="menu"
            className="absolute right-0 z-50 w-56 mt-2 overflow-hidden border rounded-xl shadow-xl bg-slate-800 border-slate-700"
          >
            <div className="px-4 py-3 border-b border-slate-700">
              <p className="text-sm font-semibold text-white">
                {user?.fullName}
              </p>
              <p className="text-xs text-slate-400 break-all">{user?.email}</p>
            </div>

            <button
              type="button"
              role="menuitem"
              onClick={handleSettings}
              className="flex items-center w-full gap-3 px-4 py-3 text-sm text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              <span>⚙️</span>
              Account Settings
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className="flex items-center w-full gap-3 px-4 py-3 text-sm text-red-400 border-t border-slate-700 hover:bg-red-500/10"
            >
              <span>↪</span>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
