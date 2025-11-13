"use client"
import Link from "next/link";
import { useState} from "react";
import Select, { MultiValue } from "react-select";


type Method = {
    value: string;
    label: string;
  };

  const Methods: readonly Method[] = [
    { value: "recall", label: "Active Recall" },
    { value: "repetition", label: "Spaced Repetition" },
    { value: "pomodoro", label: "Pomodoro Technique" },
    { value: "flashcards", label: "Flashcards"},
    { value: "problems", label: "Practice Problems" },
    { value: "notes", label: "Note Summarization"}
  ];


  export default function StudyMethodsPage() {
    const [method, setMethod] = useState<Method[]>([]);

    function handleChange(values: MultiValue<Method>) {
        setMethod(values as Method[]);
      }
    
      function handleSave() {
        if (method.length === 0) {
          alert("Please select at least one class");
          return;
        }
        alert("Saved methods: " + method.map((m) => m.label).join(", "));
      }
    
      function clearAll() {
          setMethod([]);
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
          Select Your Study Methods
          </h1>

    <div className="text-black relative border border- rounded-lg p-2 cursor-pointer"> 
        <Select
            isMulti
            value = {method}
            onChange = {handleChange}
            options={Methods}
            styles = {customStyles}
            placeholder="Choose methods..."
        />
        </div>

      <div className = "mt-6 flex justify-center gap-4">
        <button
          className="mt-8 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition flex justify-center"
          onClick={handleSave}
        >
          Save Method
        </button>
        <button
          className = "mt-8 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition flex justify-center"
          onClick={clearAll}
          disabled={method.length === 0}
          >
            Clear all
        </button>
        <Link href = "/dashboard">
            <button
            className = "mt-8 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition flex justify-center">
            Next
            </button>
        </Link>

        <span className="text-sm text-[#C1CFFB]/70 flex justify-center">
          {method.length} selected
        </span>

     </div>
      
      </section>
    </div>
  );
  

  }

