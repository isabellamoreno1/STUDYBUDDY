"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Study_Preferences() {
    const router = useRouter();
    const [selected, setSelected] = useState<string[]>([]);

    //All the study environment options
    const environments = [
        "Independent Study",
        "Collaborative Study",
        "Study Groups",
        "Discussion-Based",
        "Quiet Spaces",
        "Coffee Shops",
        "Library",
    ];

    //When user clicks next
    async function handleNext(e: React.FormEvent) {
        e.preventDefault();
        
        if (selected.length === 0) {
            alert("Please select at least one study environment.");
            return;
        }
        
        try {
            const userData = JSON.parse(localStorage.getItem("user") || "{}");
            const userId = userData.id;
            
            if (!userId) {
            alert("Please log in first");
            return;
            }
            
            const response = await fetch("http://127.0.0.1:5000/update-preferences", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                userId: userId,
                study_methods: userData.study_methods || [],
                collab: selected,
                environment: selected
            })
            });
            
            const data = await response.json();
            
            if (response.ok) {
            // ===== UPDATED: Redirect to zodiac page instead of dashboard =====
            router.push("/zodiac");
            } else {
            alert(data.error || "Failed to save");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred");
        }
        }

    function handleCheckBox (env:string){
        if (selected.includes(env)){//if already slected, removes from selected list
            const newSelection = selected.filter((item) => item !== env);
            setSelected(newSelection);
        }else {//adds to selected list
            const newSelection = [...selected, env];
            setSelected(newSelection);
        }
    }

    return (
        <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center">
      <section className="w-full max-w-3xl rounded-3xl bg-black/70 border border-white/10 px-8 py-16 text-center shadow-2xl backdrop-blur">
                <h1 className= "text-4xl font-extrabold mb-8">
                    What type of study environment do you prefer?
                </h1>
                <form onSubmit={handleNext}
                    className="grid gap-5 text-left">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {environments.map((env)=> (
                        <label key = {env}
                            className="flex items-center space-x-7">
                            <input
                                type = "checkbox"
                                checked = {selected.includes(env)}
                                onChange={()=> handleCheckBox(env)}
                                className = "w-8 h-8 border border-[#C1CFFB]/50 rounded focus:ring-2 focus:ring-[#C1CFFB]"/>
                            <span className="text-2xl font-mediu text-[#C1CFFB]">{env}</span>
                        </label>
                    ))}
                    </div>
                    <div className="mt-6 flex justify-center">
                        <button
                            type = "submit"
                            className="bg-[#C1CFFB] text-black px-6 py-3 rounded-xl font-semibold hover:bg-[#b3a0ff] hover:text-black transition">
                                Next
                        </button>
                    </div>
                </form>          
            </section>
        </div>
    );
}