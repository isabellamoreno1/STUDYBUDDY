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
  { id: "mac1105c", label: "MAC 1105C - College Algebra" },
  { id: "mac1140", label: "MAC 1140 - Pre-Calculus Algebra" },
  { id: "mac1114c", label: "MAC 1114C - College Trigonometry" },
  { id: "mac2311c", label: "MAC 2311C - Calculus I" },
  { id: "mac2312", label: "MAC 2312 - Calculus II" },
  { id: "mac2313", label: "MAC 2313 - Calculus III" },
  { id: "map2302", label: "MAP 2302 - Differential Equations" },
  { id: "mas3105", label: "MAS 3105 - Matrix & Linear Algebra" },
  { id: "mas3106", label: "MAS 3106 - Linear Algebra" },
  { id: "sta2023", label: "STA 2023 - Statistical Methods I" },
  { id: "enc3241", label: "ENC 3241 - Technical Writing" },
  { id: "enc3250", label: "ENC 3250 - Professional Writing" },
  { id: "eco2013", label: "ECO 2013 - Macroeconomics" },
  { id: "psy2012", label: "PSY 2012 - General Psychology" },
  
  //information technology
  { id: "cis3003", label: "CIS 3003 - Fundamentals of Information Technology" },
  { id: "cis3360", label: "CIS 3360 - Security in Computing" },
  { id: "cap3104", label: "CAP 3104 - Human-Computer Interaction" },
  { id: "cnt3004", label: "CNT 3004 - Computer Network Concepts" },
  { id: "cnt4603", label: "CNT 4603 - System Administration and Maintenance" },
  { id: "cnt4703c", label: "CNT 4703C - Network Laboratory" },
  { id: "cnt4714", label: "CNT 4714 - Enterprise Computing" },
  { id: "cis4004", label: "CIS 4004 - Web-Based Information Technology" },
  { id: "cis4524", label: "CIS 4524 - Managing IT Integration" },
  { id: "cop4910", label: "COP 4910 - Frontiers in Information Technology" },
  { id: "cop3223c", label: "COP 3223C - Intro to Programming with C" },
  { id: "cop2500c", label: "COP 2500C - Concepts in Computer Science" },
  { id: "cop3502c", label: "COP 3502C - Computer Science I" },
  { id: "cop3503c", label: "COP 3503C - Computer Science II" },
  { id: "cop3330", label: "COP 3330 - Object-Oriented Programming" },
  { id: "cop3402", label: "COP 3402 - Systems Software" },
  { id: "cgs3269", label: "CGS 3269 - Computer Architecture Concepts" },
  { id: "cgs3763", label: "CGS 3763 - Operating System Concepts" },
  { id: "cgs2545c", label: "CGS 2545C - Database Concepts" },
  { id: "cot3100c", label: "COT 3100C - Intro to Discrete Structures" },
  { id: "cda3103", label: "CDA 3103 - Computer Logic & Organization" },
  { id: "phi3626", label: "PHI 3626 - Ethics in Science and Technology" },
  { id: "cis3921", label: "CIS 3921 - Careers in IT" },
  { id: "cop4331c", label: "COP 4331C - Processes for Object-Oriented Software Development" },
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
