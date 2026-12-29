"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMsg.content }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.answer ?? "No response." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Failed to reach AI engine." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        AI Shopping Assistant
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Ask about products, specs, or get recommendations. Answers are grounded
        in the catalog.
      </p>

      <div className="mt-8 flex h-[500px] flex-col rounded-xl border border-border bg-white dark:border-white/14 dark:bg-zinc-900">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <p className="text-sm text-zinc-500">
              Try: &quot;Which laptop is best for programming under
              ₹80,000?&quot;
            </p>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[80%] rounded-lg px-4 py-2 text-sm ${
                m.role === "user"
                  ? "ml-auto bg-primary text-primary-inverse dark:bg-primary dark:text-primary-inverse"
                  : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white"
              }`}
            >
              {m.content}
            </div>
          ))}
          {loading && <div className="text-sm text-zinc-500">Thinking…</div>}
        </div>
        <div className="flex gap-2 border-t border-border p-3 dark:border-white/14">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about a product…"
            className="flex-1 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
          />
          <button
            onClick={send}
            disabled={loading}
            className="rounded-md bg-primary px-4 py-2 text-primary-inverse disabled:opacity-50 dark:bg-primary dark:text-primary-inverse"
            aria-label="Send"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
