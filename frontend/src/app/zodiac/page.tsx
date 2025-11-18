"use client"
import { useState } from "react";

export default function Zodiac(){
    const [zodiac,setZodiac] = useState("");

    //All the zodiac options
    const zodiacOptions = [
        "Aries",
        "Taurus",
        "Gemini",
        "Cancer",
        "Leo",
        "Virgo",
        "Libra",
        "Scorpio",
        "Sagittarius",
        "Capricorn",
        "Aquarius",
        "Pisces",
    ]; 

    //When user clicks next
    function handleNext(e: React.FormEvent) {
        e.preventDefault();//prevents page from refreshing
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB]">
            <section className = "max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30 ">
                <h1 className= "text-4xl font-extrabold mb-12">
                    What is your zodiac sign?
                </h1>
                <form onSubmit={handleNext}
                    className="grid gap-5 text-left">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {zodiacOptions.map((sign) => (
                        <label
                            key = {sign}
                            className="flex items-center space-x-7">
                            <input
                                type = "radio"
                                name = "zodiac"
                                value = {sign}
                                checked = {zodiac == sign}
                                onChange = {(e)=> setZodiac(e.target.value)}
                                className = "h-6 w-6"
                            />
                            <span className="text-2xl font-mediu text-[#C1CFFB]">{sign}</span>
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