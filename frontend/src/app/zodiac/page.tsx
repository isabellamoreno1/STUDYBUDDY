"use client"
import { useState } from "react";

export default function Zodiac(){
    const [zodiac,setZodiac] = useState("");
    const [mbti,setMbti] = useState("");

    //All the zodiac options
    const zodiacOptions = [
        "Aries","Taurus","Gemini",
        "Cancer","Leo","Virgo",
        "Libra","Scorpio","Sagittarius",
        "Capricorn","Aquarius","Pisces",
    ]; 

    const mbtiOptions = [
        "INTJ","INTP","ENTJ","ENTP",
        "INFJ","INFP","ENFJ","ENFP",
        "ISTJ","ISFJ","ESTJ","ESFJ",
        "ISTP","ISFP","ESTP","ESFP",
    ];

    //When user clicks next
    function handleNext(e: React.FormEvent) {
        e.preventDefault();//prevents page from refreshing
    }

    return (
        <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center">
            <section className = "max-w-3xl w-full bg-black px-6 py-16 text-center rounded-xl shadow-xl/30 ">
                <form onSubmit={handleNext}className="grid gap-5 text-left">
                    <div className="mb-12">
                    <h2 className= "text-4xl font-extrabold mb-12">
                    What is your zodiac sign?
                    </h2>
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
                    </div>
                    <div>
                    <h2 className= "text-4xl font-extrabold mb-12">
                    What is your MBTI personality type?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {mbtiOptions.map((type) => (
                        <label 
                            key = {type}
                            className="flex items-center space-x-7">
                            <input
                                type = "radio"
                                name = "mbti"
                                value = {type}
                                checked = {mbti == type}
                                onChange = {(e)=> setMbti(e.target.value)}
                                className = "h-6 w-6"
                            />
                            <span className="text-2xl font-mediu text-[#C1CFFB]">{type}</span>
                        </label>
                    ))}
                    </div>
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