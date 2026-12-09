import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen px-6 text-white bg-slate-950">
      <div className="w-full max-w-lg text-center">
        <p className="text-sm font-semibold tracking-[0.3em] text-blue-400 uppercase">
          Page Not Found
        </p>

        <h1 className="mt-4 text-8xl font-extrabold tracking-tight text-white sm:text-9xl">
          404
        </h1>

        <h2 className="mt-4 text-xl font-semibold sm:text-2xl">
          Looks like you've lost your way.
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
          The page you're looking for doesn't exist, may have been moved, or the
          link might be incorrect.
        </p>

        <div className="flex flex-col justify-center gap-3 mt-8 sm:flex-row">
          <Link
            to="/"
            className="px-6 py-3 text-sm font-semibold text-white transition bg-blue-600 rounded-lg hover:bg-blue-500"
          >
            Go to Homepage
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="px-6 py-3 text-sm font-semibold transition border rounded-lg border-slate-700 text-slate-300 hover:bg-slate-800"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
