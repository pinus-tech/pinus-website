"use client";

/** Accessible loading, empty, and recoverable error states for public data. */
export function ContentState({
  message,
  error = false,
  onRetry,
}: {
  message: string;
  error?: boolean;
  onRetry?: () => void;
}) {
  return (
    <div
      role={error ? "alert" : "status"}
      className="py-12 text-center text-gray-600"
    >
      <p>{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-xl border border-blue-main px-4 py-2 text-blue-main hover:bg-blue-main-10"
        >
          Try again
        </button>
      )}
    </div>
  );
}
