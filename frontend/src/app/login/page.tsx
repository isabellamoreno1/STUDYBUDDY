"use client"
import { useState } from "react";
import { useRouter } from "next/navigation"; // used to navigate to another page
import Link from "next/link";


export default function LoginPage() {

  const router = useRouter(); // Declares the object so later we can call router.push()
  const [email, setEmail] = useState(""); // Stores the email input
  const [password, setPassword] = useState(""); // Stores the password input

  const handleLogic = (e: React.FormEvent)=>{ 
    e.preventDefault(); // Prevents the browser from reloading the page
    localStorage.setItem("userEmail", email); // Stores the email so the message board can read it later
    router.push("/dashboard"); // goes to the dashboard after logging in
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
      <section className= "max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30 ">

        <h1 className= "text-4xl md:text-6xl font-extrabold text-center mb-6">
           Login
        </h1>


        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-10" onSubmit={handleLogic}>

            <label className = "text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
              Username
              <input 
                className = "mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
            </label>

            <label className = "text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
              Password
              <input 
              type = "password"
              className = "mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              />

            </label>

            <div className= "md:col-span-2 mt-2 flex justify-center">
            
            <button className="bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition">
              Login
            </button>
            
          </div>
        </form>
        
      </section>  
    </div>
  );
}
