"use client"
import Link from "next/link";
import { useState} from "react";
import Select, { MultiValue } from "react-select";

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
  { id: "enc3241", label: "ENC 3241 - Technical Writing" },
  
  //computer science 
  { id: "cop3223c", label: "COP 3223C - Intro to Programming with C" },
  { id: "cop2500c", label: "COP 2500C - Concepts in Computer Science" },
  { id: "cop3502c", label: "COP 3502C - Computer Science I" },
  { id: "cop3503c", label: "COP 3503C - Computer Science II" },
  { id: "cop3330", label: "COP 3330 - Object-Oriented Programming" },
  { id: "cop3402", label: "COP 3402 - Systems Software" },
  { id: "cot3100c", label: "COT 3100C - Intro to Discrete Structures" },
  { id: "cda3103", label: "CDA 3103 - Computer Logic & Organization" },
  { id: "cis3360", label: "CIS 3360 - Security in Computing" },
  { id: "cop4331c", label: "COP 4331C - Processes for Object-Oriented Software Development" },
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
        // ===== REMOVED: alert("Classes saved successfully!"); =====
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
    <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center">
      <section className="w-full max-w-3xl rounded-3xl bg-black/70 border border-white/10 px-8 py-16 text-center shadow-2xl backdrop-blur">
        <h1 className="text-4xl font-extrabold mb-8">
          Select Your Class
        </h1>
         
         <div
          className="text-black relative border border- rounded-lg p-2 cursor-pointer">
          <Select
            isMulti
            options = {options}
            value = {selection}
            onChange = {handleChange}
            styles = {customStyles}
          />
        </div>

      <div className = "mt-6 flex gap-3 justify-center">
        <button
          className="mt-8 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition flex justify-center"
          onClick={handleSave}
        >
          Save Class
        </button>
        <button
          className = "mt-8 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition flex justify-center"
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

        <span className="text-sm text-[#C1CFFB]/70 self-center">
          {selection.length} selected
        </span>

        </div>
      
      </section>
    </div>
  );
}