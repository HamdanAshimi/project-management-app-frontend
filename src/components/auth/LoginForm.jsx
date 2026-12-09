import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { isEmail, isNotEmpty, hasMinLength } from "./util/validation.js";
import { userInput } from "./hooks/userInput.js";
import useAuth from "../../components/auth/hooks/useAuth.js";

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    value: emailValue,
    handleInputChange: handleEmailChange,
    handleInputBlur: handleEmailBlur,
    validate: validateEmail,
  } = userInput("", (value) => !isNotEmpty(value) || !isEmail(value));

  const {
    value: passwordValue,
    handleInputChange: handlePasswordChange,
    handleInputBlur: handlePasswordBlur,
    validate: validatePassword,
  } = userInput("", (value) => !isNotEmpty(value) || !hasMinLength(value, 6));

  async function handleSubmit(event) {
    event.preventDefault();

    const emailHasError = validateEmail();
    const passwordHasError = validatePassword();

    if (emailHasError || passwordHasError) {
      if (!isNotEmpty(emailValue) && !isNotEmpty(passwordValue)) {
        toast.error("Please enter your email and password.");
      } else if (!isNotEmpty(emailValue)) {
        toast.error("Email is required.");
      } else if (!isEmail(emailValue)) {
        toast.error("Please enter a valid email address.");
      } else if (!isNotEmpty(passwordValue)) {
        toast.error("Password is required.");
      } else if (!hasMinLength(passwordValue, 6)) {
        toast.error("Password must be at least 6 characters.");
      }

      return;
    }

    try {
      setIsSubmitting(true);

      await login(emailValue.trim(), passwordValue);

      toast.success("Login successful!");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block mb-2 text-sm font-semibold text-slate-300">
          Email
        </label>

        <input
          type="email"
          placeholder="you@example.com"
          className="w-full px-3 py-3 text-sm text-white placeholder-slate-500 bg-slate-800 border rounded-lg border-slate-700 focus:outline-none focus:border-blue-500 sm:px-4 sm:text-base"
          onBlur={handleEmailBlur}
          onChange={handleEmailChange}
          value={emailValue}
        />
      </div>

      <div>
        <label className="block mb-2 text-sm font-semibold text-slate-300">
          Password
        </label>

        <input
          type="password"
          placeholder="Enter your password"
          className="w-full px-3 py-3 text-sm text-white placeholder-slate-500 bg-slate-800 border rounded-lg border-slate-700 focus:outline-none focus:border-blue-500 sm:px-4 sm:text-base"
          onBlur={handlePasswordBlur}
          onChange={handlePasswordChange}
          value={passwordValue}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 text-sm font-semibold text-white transition rounded-lg bg-blue-500 hover:bg-blue-400 disabled:opacity-50 sm:text-base"
      >
        {isSubmitting ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
