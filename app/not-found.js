import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-sm text-center space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-neutral-500">
          404 • Not Found
        </div>
        <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
          Page not found
        </h2>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          The requested page or resource could not be located.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition"
          >
            Return Home
          </Link>
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
