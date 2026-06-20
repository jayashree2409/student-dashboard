"use client";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({
  error,
  reset,
}: ErrorProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black text-white">
      <section className="rounded-3xl border border-red-500/20 bg-zinc-900 p-8 text-center">
        <h1 className="mb-4 text-2xl font-bold text-red-400">
          Something went wrong
        </h1>

        <p className="mb-6 text-zinc-400">
          {error.message}
        </p>

        <button
          onClick={() => reset()}
          className="rounded-xl bg-cyan-500 px-4 py-2 text-black font-medium"
        >
          Try Again
        </button>
      </section>
    </main>
  );
}