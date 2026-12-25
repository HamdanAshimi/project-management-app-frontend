import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "./hooks/useAuth.js";
import toast from "react-hot-toast";

export default function SignupForm() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (isSubmitting) return;

    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());

    const fullName = data.fullName.trim();
    const email = data.email.trim().toLowerCase();
    const password = data.password;
    const confirmPassword = data["confirm-password"];

    if (!fullName || !email || !password || !confirmPassword) {
      if (!fullName && !email && !password && !confirmPassword) {
        toast.error("Please fill in all fields.");
      } else if (!fullName) {
        toast.error("Full name is required.");
      } else if (!email) {
        toast.error("Email is required.");
      } else if (!password) {
        toast.error("Password is required.");
      } else if (!confirmPassword) {
        toast.error("Please confirm your password.");
      }

      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setIsSubmitting(true);

      await signup(fullName, email, password);

      toast.success("Account created successfully!");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="fullName"
          className="block mb-2 text-sm font-semibold text-slate-300"
        >
          Full Name
        </label>

        <input
          name="fullName"
          id="fullName"
          type="text"
          autoComplete="name"
          placeholder="John Doe"
          className="w-full px-3 py-3 text-sm text-white placeholder-slate-500 bg-slate-800 border rounded-lg border-slate-700 focus:outline-none focus:border-blue-500 sm:px-4 sm:text-base"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block mb-2 text-sm font-semibold text-slate-300"
        >
          Email
        </label>

        <input
          name="email"
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full px-3 py-3 text-sm text-white placeholder-slate-500 bg-slate-800 border rounded-lg border-slate-700 focus:outline-none focus:border-blue-500 sm:px-4 sm:text-base"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block mb-2 text-sm font-semibold text-slate-300"
        >
          Password
        </label>

        <input
          name="password"
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="Create a password"
          className="w-full px-3 py-3 text-sm text-white placeholder-slate-500 bg-slate-800 border rounded-lg border-slate-700 focus:outline-none focus:border-blue-500 sm:px-4 sm:text-base"
        />
      </div>

      <div>
        <label
          htmlFor="confirm-password"
          className="block mb-2 text-sm font-semibold text-slate-300"
        >
          Confirm Password
        </label>

        <input
          name="confirm-password"
          id="confirm-password"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm your password"
          className="w-full px-3 py-3 text-sm text-white placeholder-slate-500 bg-slate-800 border rounded-lg border-slate-700 focus:outline-none focus:border-blue-500 sm:px-4 sm:text-base"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 text-sm font-semibold text-white transition rounded-lg bg-blue-500 hover:bg-blue-400 disabled:opacity-50 disabled:cursor-not-allowed sm:text-base"
      >
        {isSubmitting ? "Creating account..." : "Create Account"}
      </button>
    </form>
  );
}
