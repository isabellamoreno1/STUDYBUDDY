"use client"
import { useState} from "react";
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

        <span className="text-sm text-[#C1CFFB]/70 self-center">
          {selection.length} selected
        </span>

        </div>
      
      </section>
    </div>
  );
}
