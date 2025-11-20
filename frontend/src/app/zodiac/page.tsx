"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Zodiac() {
  const router = useRouter();
  const [zodiac, setZodiac] = useState("");
  const [mbti, setMbti] = useState("");
  const [isSaving, setIsSaving] = useState(false);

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

  function handleSkip() {
    router.push("/dashboard");
  }

  async function handleSaveAndContinue(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);

    try {
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      const userId = userData.id;
      
      if (!userId) {
        alert("Please log in first");
        setIsSaving(false);
        return;
      }

      if (zodiac || mbti) {
        const response = await fetch("http://127.0.0.1:5000/update-preferences", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId,
            zodiac: zodiac || null,
            mbti: mbti || null,
          }),
        });

        if (response.ok) {
          userData.zodiac = zodiac;
          userData.mbti = mbti;
          localStorage.setItem("user", JSON.stringify(userData));
        }
      }

      router.push("/dashboard");
    } catch (error) {
      console.error("Error saving:", error);
      router.push("/dashboard");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="min-h-screen mesh-bg flex items-center justify-center px-4 py-10 text-[#E3EAFF]">
      <section className="w-full max-w-3xl rounded-3xl bg-black/70 border border-white/10 px-8 py-10 md:px-12 md:py-14 shadow-2xl backdrop-blur">
        <div className="text-center mb-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1 text-xs font-medium tracking-[0.2em] uppercase text-[#C1CFFB]/80 mb-4">
            Optional
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
            Getting to know you
          </h1>
          <p className="text-sm md:text-base text-gray-300">
            These won’t affect your matches. They just help personalize your experience.
          </p>
        </div>

        <form onSubmit={handleSaveAndContinue} className="space-y-10">
          {/* Zodiac Section */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              What is your zodiac sign?
            </h2>
           
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {zodiacOptions.map((sign) => (
                <label
                  key={sign}
                  className={`rounded-xl border px-4 py-3 text-center cursor-pointer text-sm font-medium transition
                    ${
                      zodiac === sign
                        ? "border-[#C1CFFB] bg-[#C1CFFB]/15 shadow-md"
                        : "border-white/10 bg-white/0 hover:border-[#C1CFFB]/60 hover:bg-white/5"
                    }`}
                >
                  <input
                    type="radio"
                    name="zodiac"
                    value={sign}
                    checked={zodiac === sign}
                    onChange={(e) => setZodiac(e.target.value)}
                    className="sr-only"
                  />
                  {sign}
                </label>
              ))}
            </div>
          </div>

          {/* MBTI Section */}
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4">
              What is your MBTI personality type?
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {mbtiOptions.map((type) => (
                <label
                  key={type}
                  className={`rounded-xl border px-4 py-3 text-center cursor-pointer text-sm font-semibold tracking-wide transition
                    ${
                      mbti === type
                        ? "border-[#C1CFFB] bg-[#C1CFFB]/15 shadow-md"
                        : "border-white/10 bg-white/0 hover:border-[#C1CFFB]/60 hover:bg-white/5"
                    }`}
                >
                  <input
                    type="radio"
                    name="mbti"
                    value={type}
                    checked={mbti === type}
                    onChange={(e) => setMbti(e.target.value)}
                    className="sr-only"
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="pt-4 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={handleSkip}
              disabled={isSaving}
              className="rounded-xl border border-gray-500/60 bg-transparent px-6 py-3 text-sm font-semibold text-gray-200 hover:bg-white/5 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Skip for now
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-xl bg-[#C1CFFB] px-6 py-3 text-sm font-semibold text-black hover:bg-[#b3a0ff] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? "Saving..." : "Save & Continue"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
