"use client"
import { useState } from "react";
import { useRouter } from "next/navigation"; // used to navigate to another page
import Link from "next/link";


export default function LoginPage() {

  const router = useRouter(); // Declares the object so later we can call router.push()
  const [email, setEmail] = useState(""); // Stores the email input
  const [password, setPassword] = useState(""); // Stores the password input

  const handleLogic = async (e: React.FormEvent)=>{ 
    e.preventDefault(); // Prevents the browser from reloading the page
    try {
      // Send POST request to backend
      const res = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({email, password}), //The email and password from the input
      });

      // parse the reponse body as JSON
      const data = await res.json();

      if(!res.ok) {
        alert(data.error || "Login failed");
        return;
      }

      // Store the full user object for dashboard/pages that read localStorage.getItem("user")
      const { user, token } = data;
      localStorage.setItem("user", JSON.stringify(user)); // <-- critical
      localStorage.setItem("token", token || "");
      localStorage.removeItem("userEmail");               // cleanup old key
      router.push("/dashboard");
      
    }catch(err){
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
      <section className= "max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30 ">

        <h1 className= "text-4xl md:text-6xl font-extrabold text-center mb-6">
           Login
        </h1>


        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-10" onSubmit={handleLogic}>

            <label className = "text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
              Email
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
