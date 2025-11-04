"use client"
import { useState } from "react";

type Course = {
  id: string;
  label: string;
};

const Courses: readonly Course[] = [
  //core classes
  { id: "bsc2010c", label: "BSC 2010C - Biology I" },
  { id: "bsc2011c", label: "BSC 2011C - Biology II" },
  { id: "chm2045c", label: "CHM 2045C - Chemistry Fundamentals I" },
  { id: "chm2046", label: "CHM 2046 - Chemistry Fundamentals II" },
  { id: "phy2048c", label: "PHY 2048C - Physics I with Calculus" },
  { id: "phy2049c", label: "PHY 2049C - Physics II with Calculus" },
  { id: "mac2311c", label: "MAC 2311C - Calculus I" },
  { id: "mac2312", label: "MAC 2312 - Calculus II" },
  { id: "mac2313", label: "MAC 2313 - Calculus III" },
  { id: "map2302", label: "MAP 2302 - Differential Equations" },
  { id: "mas3105", label: "MAS 3105 - Matrix & Linear Algebra" },
  { id: "mas3106", label: "MAS 3106 - Linear Algebra" },
  { id: "sta3032", label: "STA 3032 - Probability & Statistics for Engineers" },
  { id: "sta2023", label: "STA 2023 - Statistical Methods I" },
  { id: "enc3241", label: "ENC 3241 - Technical Writing" },
  

  //computer engineering
  { id: "egs1006c", label: "EGS 1006C - Intro to Engineering" },
  { id: "egn1007c", label: "EGN 1007C - Engineering Concepts and Methods" },
  { id: "cda3103c", label: "CDA 3103C - Computer Logic and Organization" },
  { id: "cda4203c", label: "CDA 4203C - Computer Architecture" },
  { id: "eel3004c", label: "EEL 3004C - Linear Circuits I"},
  { id: "eel3123c", label: "EEL 3123C - Linear Circuits II"},
  { id: "eel3211",  label: "EEL 3211 - Basic Signals and Systems" },
  { id: "eel4742c", label: "EEL 4742C - Embedded Systems" },
  { id: "eel4768", label: "EEL 4768 - Computer Networks" },
  { id: "eel3801c", label: "EEL 3801C - Computer Organization" },
  { id: "cda4630", label: "CDA 4630 - Embedded Systems Design" },
  { id: "cda4410", label: "CDA 4410 - Computer Architecture & Organization II" },
  { id: "cda4253", label: "CDA 4253 - Digital Design Fundamentals" },
  { id: "elective", label: "*Technical Elective" },
  { id: "other", label: "*Other" }
 
] as const;

const specialIds = ["elective", "other"];
const SortedCourses = Courses.toSorted((a, b) => {
  const aSpecial = specialIds.includes(a.id);
  const bSpecial = specialIds.includes(b.id);
  if (aSpecial && !bSpecial) return 1;
  if (!aSpecial && bSpecial) return -1;
  return a.label.localeCompare(b.label);
});

type CourseId = typeof SortedCourses[number]["id"]; // union of the ids

export default function ClassSelectPage() {
  const [value, setValue] = useState<"" | CourseId>("");

  function handleSave() {
    if (!value) return alert("Pick a class first");
    const chosen = SortedCourses.find(c => c.id === value)!; // non-null because value came from options
    alert(`Saved: ${chosen.label}`);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
      <section className="max-w-md w-full bg-black px-8 py-12 rounded-xl shadow-xl text-center">
        <h1 className="text-4xl font-extrabold mb-8">Select Your Class</h1>

        <label htmlFor="class" className="sr-only">Class</label>
        <select
          id="class"
          className="w-full text-[#C1CFFB] bg-transparent border border-[#C1CFFB]/30 px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"
          value={value}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setValue(e.target.value as CourseId)
          }
        >
          <option value="" disabled>Choose a class...</option>
          {SortedCourses.map(c => (
            <option key={c.id} value={c.id} className="bg-black">
              {c.label}
            </option>
          ))}
        </select>

        <button
          className="mt-8 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition"
          onClick={handleSave}
        >
          Save Class
        </button>
      </section>
    </div>
  );
}
