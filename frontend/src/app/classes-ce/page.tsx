"use client"
import { useState } from "react";
import Select, { MultiValue } from "react-select";
import Link from "next/link";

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
  { id: "elective", label: "Technical Elective" },
  { id: "other", label: "Other" }
 
] as const;

const specialIds = ["elective", "other"];
const SortedCourses = Courses.toSorted((a, b) => {
  const aSpecial = specialIds.includes(a.id);
  const bSpecial = specialIds.includes(b.id);
  if (aSpecial && !bSpecial) return 1;
  if (!aSpecial && bSpecial) return -1;
  return a.label.localeCompare(b.label);
});

type CourseId = (typeof SortedCourses)[number]["id"]; // union of the ids
type Option = { value: CourseId; label: string };
const options: Option[] = SortedCourses.map(c => ({ value: c.id, label: c.label }));


export default function ClassSelectPage() {
  const [selection, setSelection] = useState<Option[]>([]);
 
  function handleChange(values: MultiValue<Option>) {
    setSelection(values as Option[]);
  }

  async function handleSave() {
    if (selection.length === 0) {
      alert("Please select at least one class");
      return;
    }
    
    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = userData.id;
      const token = localStorage.getItem("token");
      
      if (!userId || !token) {
        alert("Please log in first");
        return;
      }
      
      const classLabels = selection.map(o => o.label);
      
      const response = await fetch("http://127.0.0.1:5000/update-classes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: userId,
          classes: classLabels
        })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        alert("Classes saved successfully!");
        userData.classes = classLabels;
        localStorage.setItem("user", JSON.stringify(userData));
      } else {
        alert(data.error || "Failed to save classes");
      }
    } catch (error) {
      console.error("Error saving classes:", error);
      alert("An error occurred. Please try again.");
    }
  }

  function clearAll() {
      setSelection([]);
  }

  // Make selected options + pills use purple color
const customStyles = {
  // each row in the dropdown
  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isSelected ? "#C1CFFB" : "white",
    color: "black",
  }),
  // the little tags/pills that show what you picked
  multiValue: (base: any) => ({
    ...base,
    backgroundColor: "#C1CFFB",
  }),
  // text inside each pill
  multiValueLabel: (base: any) => ({
    ...base,
    color: "black",
    fontWeight: 500,
  }),
  // the “x” on each pill
  multiValueRemove: (base: any) => ({
    ...base,
    color: "black",
    ":hover": { backgroundColor: "black", color: "#C1CFFB" },
  }),
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
      <section className="max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30">
        <h1 className="text-4xl font-extrabold mb-8">
          Select Your Class
          </h1>

          <div
          className="text-black relative border border- rounded-lg p-2 cursor-pointer"
          >
          
        <Select
          isMulti
          options = {options}
          value = {selection}
          onChange = {handleChange}
          styles = {customStyles}
        />
        </div>

      <div className = "mt-6 flex flex-wrap gap-3">
        <button
          className="mt-8 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition"
          onClick={handleSave}
        >
          Save Class
        </button>
        <button
          className = "mt-8 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition"
          onClick={clearAll}
          disabled={selection.length === 0}
          >
            Clear all
        </button>

        <Link href = "/study-methods">
          <button 
          type = "submit"
            className="mt-8 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition flex justify-center">
            Next
          </button>
        </Link>

        <span className="text-sm text-[#C1CFFB]/70 self-baseline-last">
          {selection.length} selected
        </span>

        </div>
      
      </section>
    </div>
  );
}
