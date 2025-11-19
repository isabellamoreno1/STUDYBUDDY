"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation"; // used to navigate to another page


export default function SignUpPage() {

  const router = useRouter(); // will be used to navigate to other pages

  // Creating the constants to populate the user info for the DB
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // prevents the page to reload
  try{
      const res = await fetch("http://127.0.0.1:5000/sign_up", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // Backend is taking in the JSON 
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          password,
        }),
      });

      const data = await res.json().catch((err)=> {
        console.error("Error parsin JSON: ", err);
        return{};
      });


      console.log("Signup Reponse: ", data);

      if(res.ok){
      // Save user data to localStorage
      localStorage.setItem("user", JSON.stringify(data));
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      
      // ✅ REMOVED: alert("Account created");
      router.push("/major"); // Redirect to major selection page
          }else{
            alert(data.error || "Signup FAILED")
          }
    }catch(err){
      console.error("FETCH Failed: ", err);
      alert("Could not reach the server.");
    }
    
  };

  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
      <section className= "max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30 ">

        <h1 className= "text-4xl md:text-6xl font-extrabold text-center mb-6">
           Create an Account
        </h1>


        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-10"
        >
          <label className="text-[#C1CFFB] font-semibold text-sm flex flex-col">
            First Name
            <input name="firstName" 
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none" />
          </label>

          <label className="text-[#C1CFFB] font-semibold text-sm flex flex-col">
            Last Name
            <input name="lastName" 
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none" />
          </label>

          <label className="text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
            Email
            <input type="email" 
            name="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"/>
          </label>

          <label className="text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
            Password
            <input type="password" name="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"/>
          </label>

          <div className="md:col-span-2 mt-4 flex justify-center">
            <button type="submit" className="w-full md:w-auto px-8 py-3 bg-[#C1CFFB] text-black rounded-xl hover:bg-[#b3a0ff] transition">
              Create
            </button>
          </div>
        </form>
        
      </section>  
    </div>
  );
}