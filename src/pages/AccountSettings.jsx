import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import useAuth from "../components/auth/hooks/useAuth.js";
import Modal from "../ui/Modal.jsx";

export default function AccountSettings() {
  const { user, deactivateAccount, deleteAccount } = useAuth();
  const navigate = useNavigate();

  const deactivateModal = useRef();
  const deleteModal = useRef();

  const [deactivatePassword, setDeactivatePassword] = useState("");
  const [deletePassword, setDeletePassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);

  function openDeactivateModal() {
    setDeactivatePassword("");
    deactivateModal.current.open();
  }

  function openDeleteModal() {
    setDeletePassword("");
    setConfirmation("");
    deleteModal.current.open();
  }

  async function handleDeactivate(event) {
    event.preventDefault();

    try {
      setLoading(true);

      await deactivateAccount(deactivatePassword);

      deactivateModal.current.close();

      toast.success("Your account has been deactivated.");
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to deactivate account.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(event) {
    event.preventDefault();

    if (confirmation !== "DELETE") {
      toast.error('Please type "DELETE" to confirm.');
      return;
    }

    try {
      setLoading(true);

      await deleteAccount(deletePassword);

      deleteModal.current.close();

      toast.success("Your account has been permanently deleted.");
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto text-white">
      {/* Page heading */}
      <div className="mb-8">
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="mb-5 text-sm text-slate-400 transition hover:text-white"
        >
          ← Back to Dashboard
        </button>

        <h2 className="text-2xl font-bold sm:text-3xl">Account Settings</h2>

        <p className="mt-2 text-sm text-slate-400">
          Manage your account preferences and account security.
        </p>
      </div>

      {/* Profile information */}
      <section className="p-5 mb-6 border rounded-xl bg-slate-800 border-slate-700 sm:p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="flex items-center justify-center w-14 h-14 text-xl font-bold bg-blue-500 rounded-full shrink-0">
            {user?.fullName?.trim().charAt(0).toUpperCase() || "U"}
          </div>

          <div>
            <h3 className="font-semibold">Personal Information</h3>
            <p className="text-xs text-slate-400">Your account details</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block mb-2 text-sm text-slate-400">
              Full Name
            </label>

            <div className="p-3 text-sm border rounded-lg bg-slate-900 border-slate-700">
              {user?.fullName || "Not available"}
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm text-slate-400">
              Email Address
            </label>

            <div className="p-3 text-sm border rounded-lg bg-slate-900 border-slate-700 break-all">
              {user?.email || "Not available"}
            </div>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-500">
          Profile editing will be added separately.
        </p>
      </section>

      {/* Security */}
      <section className="p-5 mb-6 border rounded-xl bg-slate-800 border-slate-700 sm:p-6">
        <h3 className="font-semibold">Security</h3>

        <p className="mt-1 text-sm text-slate-400">Keep your account secure.</p>

        <div className="flex items-center justify-between gap-4 mt-5">
          <div>
            <p className="text-sm font-medium">Password</p>

            <p className="text-xs text-slate-400">
              Change your account password.
            </p>
          </div>

          <span className="text-xs text-slate-500">Coming soon</span>
        </div>
      </section>

      {/* Danger zone */}
      <section className="p-6 border border-red-500/30 rounded-xl bg-slate-800 sm:p-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xl text-amber-400">⚠</span>

          <h3 className="text-lg font-semibold text-red-400">Danger Zone</h3>
        </div>

        <p className="mb-8 text-sm leading-6 text-slate-400">
          These actions affect your account access and data. Read each
          description carefully before proceeding.
        </p>

        {/* Deactivate */}
        <div className="flex flex-col justify-between gap-5 py-6 border-t border-slate-700 sm:flex-row sm:items-center sm:gap-8">
          <div className="flex-1">
            <h4 className="text-base font-semibold">Deactivate Account</h4>

            <p className="max-w-2xl mt-2 text-sm leading-6 text-slate-400">
              Temporarily disable your account. Your projects and tasks will
              remain saved. You can reactivate by logging in again.
            </p>
          </div>

          <button
            type="button"
            onClick={openDeactivateModal}
            className="w-full px-6 py-3 text-sm font-semibold transition border rounded-lg border-amber-500/50 text-amber-400 hover:bg-amber-500/10 sm:w-auto sm:min-w-[140px]"
          >
            Deactivate
          </button>
        </div>

        {/* Permanently Delete */}
        <div className="flex flex-col justify-between gap-5 py-6 border-t border-slate-700 sm:flex-row sm:items-center sm:gap-8">
          <div className="flex-1">
            <h4 className="text-base font-semibold">
              Permanently Delete Account
            </h4>

            <p className="max-w-2xl mt-2 text-sm leading-6 text-slate-400">
              Permanently remove your account, projects and tasks. This action
              cannot be undone.
            </p>
          </div>

          <button
            type="button"
            onClick={openDeleteModal}
            className="w-full px-6 py-3 text-sm font-semibold text-red-400 transition border border-red-500/50 rounded-lg hover:bg-red-500/10 sm:w-auto sm:min-w-[170px]"
          >
            Delete Account
          </button>
        </div>
      </section>

      {/* Deactivate Account Modal */}
      <Modal ref={deactivateModal} buttonCaption="Cancel">
        <h3 className="text-xl font-bold text-amber-400">
          Deactivate your account?
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          Your account will be temporarily disabled. Your projects and tasks
          will remain saved, and you can reactivate by logging in again.
        </p>

        <form onSubmit={handleDeactivate} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="deactivate-password"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Enter your current password
            </label>

            <input
              id="deactivate-password"
              type="password"
              autoComplete="current-password"
              required
              value={deactivatePassword}
              onChange={(event) => setDeactivatePassword(event.target.value)}
              placeholder="Your current password"
              className="w-full px-4 py-3 text-sm text-white border rounded-lg bg-slate-800 border-slate-600 focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-3 text-sm font-semibold text-white transition bg-amber-600 rounded-lg hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Processing..." : "Deactivate Account"}
          </button>
        </form>
      </Modal>

      {/* Permanently Delete Account Modal */}
      <Modal ref={deleteModal} buttonCaption="Cancel">
        <h3 className="text-xl font-bold text-red-400">Delete your account?</h3>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          This will permanently delete your account, projects and tasks. You
          cannot recover them after deletion.
        </p>

        <form onSubmit={handleDelete} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="delete-password"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Enter your current password
            </label>

            <input
              id="delete-password"
              type="password"
              autoComplete="current-password"
              required
              value={deletePassword}
              onChange={(event) => setDeletePassword(event.target.value)}
              placeholder="Your current password"
              className="w-full px-4 py-3 text-sm text-white border rounded-lg bg-slate-800 border-slate-600 focus:outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label
              htmlFor="delete-confirmation"
              className="block mb-2 text-sm font-medium text-slate-300"
            >
              Type DELETE to confirm
            </label>

            <input
              id="delete-confirmation"
              type="text"
              required
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              placeholder="DELETE"
              className="w-full px-4 py-3 text-sm text-white border rounded-lg bg-slate-800 border-slate-600 focus:outline-none focus:border-red-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading || confirmation !== "DELETE"}
            className="w-full px-4 py-3 text-sm font-semibold text-white transition bg-red-600 rounded-lg hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Processing..." : "Permanently Delete"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
