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
  { id: "sta2023", label: "STA 2023 - Statistical Methods I" },
  { id: "sta4163", label: "STA 4163 - Statistical Methods II" },
  { id: "sta4164", label: "STA 4164 - Statistical Methods III" },
  { id: "sta4241", label: "STA 4241 - Statistical Learning" },
  { id: "sta4364", label: "STA 4364 - Statistical Foundations of DS & AI I" },
  { id: "sta4365", label: "STA 4365 - Statistical Foundations of DS & AI II" },
  { id: "sta4724", label: "STA 4724 - Big Data Analytics Methods" },
  { id: "sta4852", label: "STA 4852 - Applied Time Series" },
  { id: "map4112", label: "MAP 4112 - Mathematical Foundations for ML & AI" },
  { id: "enc3241", label: "ENC 3241 - Technical Writing" },


  //data science
  { id: "cop2500c", label: "COP 2500C - Concepts in Computing" },
  { id: "cop3223c", label: "COP 3223C - Introduction to Programming in C" },
  { id: "cop3502c", label: "COP 3502C - Computer Science I" },
  { id: "cop4283", label: "COP 4283 - Data Science Programming" },
  { id: "cap4611", label: "CAP 4611 - Algorithms for Machine Learning" },
  { id: "cda4203",  label: "CDA 4203 - Computer Architecture" },
  { id: "cis4340", label: "CIS 4340 - Data Management Technology" },
  { id: "isc4241", label: "ISC 4241 - Data Science I" },
  { id: "isc4242", label: "ISC 4242 - Data Science II" },
  { id: "isc4551", label: "ISC 4551 - Data Graphics and Visualization" },
  { id: "isc4311", label: "ISC 4311 - Predictive Analytics" },
  { id: "isc4323c", label: "ISC 4323C - Praxis for Data Science" },
  { id: "cot3100c", label: "COT 3100C - Intro to Discrete Structures" },
  { id: "mhf3302", label: "MHF 3302 - Logic and Proof" },
  { id: "esi4312", label: "ESI 4312 - Deterministic Methods for Operations Research" },
  { id: "elective", label: "Technical Elective" },
  { id: "other", label: "Other" }

] as const;

const SortedCourses = Courses.toSorted((a, b) => a.label.localeCompare(b.label));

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
