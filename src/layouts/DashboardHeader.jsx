import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import useAuth from "../components/auth/hooks/useAuth.js";

export default function DashboardHeader() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();

    toast.success("Logged out successfully!");
    navigate("/", { replace: true });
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
      <div>
        <h1 className="text-xl font-bold text-white">Project Manager</h1>

        <p className="text-sm text-slate-400">Manage your projects and tasks</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 font-semibold text-white bg-blue-500 rounded-full">
            {initials}
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-white">{user?.fullName}</p>

            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 text-sm font-medium text-red-400 transition border rounded-lg border-slate-700 hover:bg-red-500/10 hover:border-red-500"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
