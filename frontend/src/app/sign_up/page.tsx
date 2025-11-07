import Image from "next/image";
import Link from "next/link";

export default function SignUpPage() {

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
      <section className= "max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30 ">

        <h1 className= "text-4xl md:text-6xl font-extrabold text-center mb-6">
           Create an Account
        </h1>

<<<<<<< HEAD
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-10">

            <label className = "text-[#C1CFFB] font-semibold text-sm flex flex-col">
            First Name
              <input
              required
               className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none" />
            </label>
            
            <label className = "text-[#C1CFFB] font-semibold text-sm flex flex-col">
              Last Name
              <input 
              required
              className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none" />
            </label>

            <label className = "text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
              Email
              <input 
              required
              className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"/>
            </label>

            <label className = "text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
              Username
              <input 
              required
              className = "mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"/>
            </label>

            <label className = "text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
              Password
              required
              <input className = "mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"/>
            </label>

            <div className= "md:col-span-2 mt-4 flex justify-center">
            <Link href = "/dashboard">
            <button className="w-full md:w-auto px-8 py-3 bg-[#C1CFFB] text-black rounded-xl hover:bg-[#b3a0ff] transition">
              Create
            </button>
            </Link>
=======

        <form
          action="http://localhost:5000/signup"
          method="POST"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-10"
        >
          <label className="text-[#C1CFFB] font-semibold text-sm flex flex-col">
            First Name
            <input name="firstName" className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none" />
          </label>

          <label className="text-[#C1CFFB] font-semibold text-sm flex flex-col">
            Last Name
            <input name="lastName" className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none" />
          </label>

          <label className="text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
            Email
            <input type="email" name="email" className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"/>
          </label>

          <label className="text-[#C1CFFB] font-semibold text-sm flex flex-col md:col-span-2">
            Password
            <input type="password" name="password" className="mt-2 text-[#C1CFFB] placeholder-[#C1CFFB]/60 bg-transparent border border-[#C1CFFB]/30 px-3 py-3 rounded-lg focus:ring-2 focus:ring-[#C1CFFB] outline-none"/>
          </label>

          <div className="md:col-span-2 mt-4 flex justify-center">
            <button type="submit" className="w-full md:w-auto px-8 py-3 bg-[#C1CFFB] text-black rounded-xl hover:bg-[#b3a0ff] transition">
              Create
            </button>
>>>>>>> 608ffc7 (Add Minor Changes to frontend)
          </div>
        </form>
        
      </section>  
    </div>
  );
}
