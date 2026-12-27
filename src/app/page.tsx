"use client";

import { useState, useEffect, FormEvent } from "react";

interface Run {
  id: string;
  input: string;
  output: string;
  created_at: string;
}

export default function Home() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [runs, setRuns] = useState<Run[]>([]);

  async function fetchRuns() {
    const res = await fetch("/api/runs");
    if (res.ok) {
      setRuns(await res.json());
    }
  }

  useEffect(() => {
    fetchRuns();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    setReply("");

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    setReply(data.reply ?? data.error);
    setMessage("");
    setLoading(false);
    fetchRuns();
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-zinc-50 dark:bg-zinc-950 p-8 font-sans">
      <main className="w-full max-w-2xl space-y-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Hello Agent
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask Claude something..."
            className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-zinc-900 px-5 py-2 font-medium text-white hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>

        {reply && (
          <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="mb-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
              Reply
            </h2>
            <p className="whitespace-pre-wrap text-zinc-800 dark:text-zinc-200">
              {reply}
            </p>
          </div>
        )}

        <section>
          <h2 className="mb-3 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            Recent Runs
          </h2>
          {runs.length === 0 ? (
            <p className="text-zinc-500">No runs yet.</p>
          ) : (
            <ul className="space-y-3">
              {runs.map((run) => (
                <li
                  key={run.id}
                  className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <p className="text-xs text-zinc-400">
                    {new Date(run.created_at).toLocaleString()}
                  </p>
                  <p className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                    {run.input}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-zinc-600 dark:text-zinc-400">
                    {run.output}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
