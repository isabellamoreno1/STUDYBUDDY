"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function MajorPage() {
    const router = useRouter();
    const [major, setMajor] = useState("");

    // ===== FIXED: Only 4 majors to match backend and settings page =====
    const routeByMajor: Record<string, string> = {
        "Computer Science": "/classes-cs",
        "Computer Engineering": "/classes-ce",
        "Data Science": "/classes-ds",
        "Information Technology": "/classes-it",
      };
    
      async function handleNext(e: React.FormEvent) {
        e.preventDefault();
        
        const route = routeByMajor[major.trim()];
        if (!route) {
          alert("Please pick one of the listed majors.");
          return;
        }

        // Get user ID from localStorage
        const userData = JSON.parse(localStorage.getItem("user") || "{}");
        
        // Save major to backend
        await fetch("http://127.0.0.1:5000/update-major", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: userData.id,
            major: major.trim()
          })
        });

        // Navigate to next page
        router.push(route);
      }
    
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
      <section className= "max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30 ">

        <h1 className= "text-4xl font-extrabold mb-8">
           What is your major?
        </h1>


        <form 
          onSubmit = {handleNext}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-10">
        
        <label className="text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
            
            <input
                list = "majors"
                name = "major"
                id = "major"
                onChange={(e) => setMajor(e.target.value)}
                placeholder = "Start typing your major..."
                className = "mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"/>
            
            {/* ===== FIXED: Only 4 majors to match backend ===== */}
            <datalist id = "majors">
            <option value="Computer Science" />
            <option value="Computer Engineering" />
            <option value="Data Science" />
            <option value="Information Technology" />
            </datalist>
        </label>

            <div className= "md:col-span-2 mt-2 flex justify-center">
                <button 
                  type = "submit"
                  className="bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition">
                Next
                </button>
            </div>
         
        </form>
        
      </section>  
    </div>
  );
}