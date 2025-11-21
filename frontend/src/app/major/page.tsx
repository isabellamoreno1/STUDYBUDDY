"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";


const MAJORS = [
  "Computer Science",
  "Computer Engineering",
  "Data Science",
  "Information Technology",
] as const;

type Major = (typeof MAJORS)[number];

const routeByMajor: Record<Major, string> = {
  "Computer Science": "/classes-cs",
  "Computer Engineering": "/classes-ce",
  "Data Science": "/classes-ds",
  "Information Technology": "/classes-it",
};

export default function MajorPage() {
  const router = useRouter();
  const [major, setMajor] = useState<Major | null>(null);

  async function handleNext(e: React.FormEvent) {
    e.preventDefault();

    if (!major) {
      alert("Please pick one of the listed majors.");
      return;
    }

    const route = routeByMajor[major];

    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");

      if (!userData.id) {
        alert("Please log in first");
        return;
      }

      await fetch("http://127.0.0.1:5000/update-major", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userData.id,
          major,
        }),
      });

      router.push(route);
    } catch (err) {
      console.error("Error saving major:", err);
      router.push(route); // still go forward
    }
  }

        //next page
        router.push(route);
      }
    
  
  return (
    <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center">
      <section className="w-full max-w-3xl rounded-3xl bg-black/70 border border-white/10 px-8 py-16 text-center shadow-2xl backdrop-blur">
        <h1 className="text-4xl font-extrabold mb-8">
          What is your major?
        </h1>

        <form onSubmit={handleNext} className="mt-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {MAJORS.map((m) => (
              <label
                key={m}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-sm font-semibold transition
                  ${
                    major === m
                      ? "border-[#C1CFFB] bg-[#C1CFFB]/15"
                      : "border-white/10 hover:border-[#C1CFFB]/60 hover:bg-white/5"
                  }`}
              >
                <input
                  type="radio"
                  name="major"
                  value={m}
                  className="sr-only"
                  checked={major === m}
                  onChange={() => setMajor(m)}
                />
                {m}
              </label>
            ))}
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="submit"
              className="bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition"
            >
              Next
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
