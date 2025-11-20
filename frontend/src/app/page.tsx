import Image from "next/image";
import Link from "next/link";

export default function Home() {

  return (
    <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center">

      <section className= "min-w-4xl h-[420px] w-full bg-BlackLite px-6 py-22 text-center rounded-xl shadow-xl/30 ">

        <h1 className= "text-5xl md:text-6xl font-extrabold text-center mb-6">
          Study Buddy
        </h1>

        <p className= "text-lg text-[#C1CFFB] mb-10 max-w-xl mx-auto">
          Join the ultimate platform to connect with fellow students, enhance your learning, and find your ideal study partners for success.
        </p>

        <div className= "flex justify-center gap-4 space-x-20">
          <Link href = "/login">
            <button className="w-28 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition">
              Log In
            </button>
          </Link>

          <Link href = "/sign_up">
            <button className="w-28 bg-[#C1CFFB] text-black font-semibold px-6 py-3  hover:bg-black hover:text-[#C1CFFB] rounded-xl transition">
                Sign up
              </button>
          </Link>
        </div>
        
      </section>  
      
    </div>
  );
}
