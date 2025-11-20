import Image from "next/image";
import Link from "next/link";

export default function Home() {

  return (
    <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center px-4 py-10">

      <section className="w-full max-w-3xl rounded-3xl bg-black/70 border border-white/10 px-8 py-16 text-center shadow-2xl backdrop-blur">

        <h1 className= "text-4xl md:text-6xl font-extrabold text-center mb-6">
          Get Ready to Elevate your Grades!
        </h1>

        <p className= "text-lg text-[#C1CFFB] mb-10">
          Join the ultimate platform to connect with fellow students, enhance your learning, and find your ideal study partners for success.
        </p>

        <div className= "flex justify-start gap-4 mx-auto max-w-fit space-x-20">
          <Link href = "/login">
            <button className="bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition">
              Log In
            </button>
          </Link>

          <Link href = "/sign_up">
            <button className="bg-[#C1CFFB] text-black font-semibold px-6 py-3  hover:bg-black hover:text-[#C1CFFB] rounded-xl transition">
                Sign up
              </button>
          </Link>
        </div>
        
      </section>  
      
    </div>
  );
}
