"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export default function Home() {

  return (
    <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center">
      
      <motion.section
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{
          opacity: 1,
          y: [0, -6, 0],   
          scale: 1,
        }}
        transition={{
          opacity: { duration: 0.8, ease: "easeOut" },
          y: {
            duration: 6,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          },
        }}
        whileHover={{
          boxShadow: "0px 20px 60px rgba(193, 207, 251, 0.25)",
          scale: 1.01,
        }}
        className="min-w-4xl h-[420px] w-full bg-[#1f2235] px-6 py-22 text-center rounded-xl shadow-xl/30"
      >
        
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold text-center mb-6"
        >
          Study Buddy
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="text-lg text-[#C1CFFB] mb-10 max-w-xl mx-auto"
        >
          Join the ultimate platform to connect with fellow students, enhance your learning, and find your ideal study partners for success.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.4 }}
          className="flex justify-center gap-4 space-x-20"
        >
          <Link href="/login">
            <button className="w-28 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition">
              Log In
            </button>
          </Link>

          <Link href="/sign_up">
            <button className="w-28 bg-[#C1CFFB] text-black font-semibold px-6 py-3 hover:bg-black hover:text-[#C1CFFB] rounded-xl transition">
              Sign up
            </button>
          </Link>
        </motion.div>

      </motion.section>
      
    </div>
  );
}
