export default function Loading({
  message = "Loading...",
  fullScreen = false,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen" : "py-10"
      }`}
    >
      <div className="w-8 h-8 border-4 border-slate-300 border-t-blue-500 rounded-full animate-spin" />

      <p className="text-sm text-slate-400">{message}</p>
    </div>
  );
}
