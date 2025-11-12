import Link from "next/link";


const lavender = "#C1CFFB";


const recommended = [
  { id: 1, name: "Alex R.", course: "COP 3502", overlap: "MWF 2–3pm", score: 92 },
  { id: 2, name: "Nina P.", course: "Discrete Math", overlap: "T/Th 10–11am", score: 88 },
  { id: 3, name: "Sam T.", course: "Linear Algebra", overlap: "Sat 12–2pm", score: 84 },
];

const sessions = [
  { id: 1, title: "COP 3502 – Arrays Review", when: "Tomorrow • 5:00 PM", where: "Library 3rd Floor" },
  { id: 2, title: "Discrete Math – Proofs", when: "Fri • 2:30 PM", where: "ENG2 102" },
];

const messages = [
  { id: 1, from: "Nina", text: "Hey! Want to pair for HW3?", time: "2h" },
  { id: 2, from: "Alex", text: "I can meet after class today.", time: "1d" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
      <div className="mx-auto max-w-6xl px-6 py-12">
     
        <header className="mb-8">
          <h1 className="text-3xl text-black md:text-5xl font-extrabold tracking-tight">
            Welcome back, Isabella </h1>
          <p className="mt-2 text-black opacity-85 max-w-2xl">
            Here’s a quick look at your matches, messages, and study plans. Pick an action to get started.</p>
        </header>

    
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <ActionCard href="/find-buddy" title="Find a Study Buddy" subtitle="Filter by course & time" />
          <ActionCard href="/groups" title="Create a Group" subtitle="Start a study session" />
          <ActionCard href="/profile" title="Edit Profile" subtitle="Courses & availability" />
        </section>

        {/* MAIN GRID */}
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Recommended Matches */}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Recommended Buddies</h2>
              <Link href="/find-buddy" className="text-sm underline">See all</Link>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommended.map((r) => (
                <li key={r.id} className="rounded-xl border border-[#C1CFFB]/20 bg-black/60 p-4">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-sm opacity-80">{r.course}</div>
                  <div className="text-xs mt-1 opacity-70">{r.overlap}</div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs opacity-70">Match {r.score}%</span>
                    <Link href={`/messages?with=${r.id}`} className="text-black bg-[#C1CFFB] px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-[#b3a0ff]">Message</Link>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          {/* Right: Messages + Upcoming */}
          <div className="space-y-6">
            <Card>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">Recent Messages</h2>
                <Link href="/messages" className="text-sm underline">Open inbox</Link>
              </div>
              <ul className="space-y-3">
                {messages.map((m) => (
                  <li key={m.id} className="rounded-lg border border-[#C1CFFB]/20 bg-black/60 p-3">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{m.from}</div>
                      <div className="text-xs opacity-60">{m.time}</div>
                    </div>
                    <p className="text-sm opacity-90 mt-1">{m.text}</p>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold">Upcoming Sessions</h2>
                <Link href="/groups" className="text-sm underline">Create one</Link>
              </div>
              <ul className="space-y-3">
                {sessions.map((s) => (
                  <li key={s.id} className="rounded-lg border border-[#C1CFFB]/20 bg-black/60 p-3">
                    <div className="font-medium">{s.title}</div>
                    <div className="text-xs opacity-70 mt-1">{s.when} • {s.where}</div>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}

// --- UI helpers ---
function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section
      className={`rounded-2xl border border-[${lavender}]/20 bg-black/70 p-6 shadow-[0_10px_25px_rgba(0,0,0,0.35)] backdrop-blur ${className}`}
    >
      {children}
    </section>
  );
}

function ActionCard({ href, title, subtitle }: { href: string; title: string; subtitle: string }) {
  return (
    <Link
      href={href}
      className="rounded-2xl border border-[#C1CFFB]/20 bg-black/70 p-5 hover:bg-black/80 transition flex flex-col gap-1 shadow-[0_10px_25px_rgba(0,0,0,0.3)]"
    >
      <div className="text-lg font-semibold">{title}</div>
      <div className="text-sm opacity-80">{subtitle}</div>
    </Link>
  );
}


