"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const METHODS = [
  "Active Recall",
  "Spaced Repetition",
  "Flashcards",
  "Practice Problems",
  "Teaching Others",
  "Group Study",
  "Review/Summarize Notes",
];

export default function StudyMethodsPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  function toggle(method: string) {
    setSelected((s) => (s.includes(method) ? s.filter(x => x !== method) : [...s, method]));
  }

  async function handleNext(e: React.FormEvent) {
    e.preventDefault();
    if (!selected.length) return alert("Select at least one method.");

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user.id) return alert("Please sign up first.");

    const res = await fetch("http://localhost:5000/update-preferences", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: user.id, study_methods: selected }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return alert(data.error || "Failed to save.");
    }

    user.study_methods = selected;
    localStorage.setItem("user", JSON.stringify(user));
    const next = "/study_preferences"; // underscore to match folder
  router.replace(next);
  setTimeout(() => (window.location.href = next), 0); // fallback
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
      <section className="max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30">
        <h1 className="text-4xl font-extrabold mb-8">What study methods do you use?</h1>

        <form onSubmit={handleNext} className="grid gap-5 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {METHODS.map((m) => (
              <label key={m} className="flex items-center space-x-4">
                <input
                  type="checkbox"
                  checked={selected.includes(m)}
                  onChange={() => toggle(m)}
                  className="w-6 h-6 border border-[#C1CFFB]/50 rounded focus:ring-2 focus:ring-[#C1CFFB]"
                />
                <span className="text-xl font-medium text-[#C1CFFB]">{m}</span>
              </label>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <button className="bg-[#C1CFFB] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#b3a0ff] transition">
              Next
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
