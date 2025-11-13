import Image from "next/image";
import Link from "next/link";

export default function Home() {
  
  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">

      <nav className = " flex justify-between items-center px-8 py-10 bg-white backdrop-blur-md border-b border-white/10 fixed top-0 w-full z-50 ">

      </nav>


      <section className= "max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30 ">

        <h1 className= "text-4xl md:text-6xl font-extrabold text-center mb-6">
          Get Ready to Elevate your Grades!
        </h1>

        <p className= "text-lg text-[#C1CFFB] mb-10">
          Join the ultimate platform to connect with fellow students, enhance your learning, and find your ideal study partners for success.
        </p>

        <div className= "flex justify-start gap-4 mx-auto max-w-fit space-x-20">
<<<<<<< HEAD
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
=======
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
>>>>>>> 9d189dd67ea7aeabc7099ba202d097aacee03487
        </div>
        
      </section>  
      
    </div>
  );
}
