"use client"
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  major: string;
  classes: string[];
  study_methods: string[];
  environment: string[];
  zodiac: string;
  mbti: string;
}

const STUDY_METHODS = [
  "Active Recall",
  "Spaced Repetition",
  "Flashcards",
  "Practice Problems",
  "Teaching Others",
  "Group Study",
  "Review/Summarize Notes",
];

const ENVIRONMENTS = [
  "Independent Study",
  "Collaborative Study",
  "Study Groups",
  "Discussion-Based",
  "Quiet Spaces",
  "Coffee Shops",
  "Library",
];

const AVAILABLE_COURSES = [
  // Core classes
  "BSC 2010C - Biology I",
  "BSC 2011C - Biology II",
  "CHM 2045C - Chemistry Fundamentals I",
  "CHM 2046 - Chemistry Fundamentals II",
  "PHY 2048C - Physics I with Calculus",
  "PHY 2049C - Physics II with Calculus",
  "MAC 1105C - College Algebra",
  "MAC 1140 - Pre-Calculus Algebra",
  "MAC 1114C - College Trigonometry",
  "MAC 2311C - Calculus I",
  "MAC 2312 - Calculus II",
  "MAC 2313 - Calculus III",
  "MAP 2302 - Differential Equations",
  "MAS 3105 - Matrix & Linear Algebra",
  "MAS 3106 - Linear Algebra",
  "STA 2023 - Statistical Methods I",
  "STA 3032 - Probability & Statistics for Engineers",
  "ENC 3241 - Technical Writing",
  "ENC 3250 - Professional Writing",
  "ECO 2013 - Macroeconomics",
  "PSY 2012 - General Psychology",

  // Computer Science courses
  "COP 3223C - Intro to Programming with C",
  "COP 2500C - Concepts in Computer Science",
  "COP 3502C - Computer Science I",
  "COP 3503C - Computer Science II",
  "COP 3330 - Object-Oriented Programming",
  "COP 3402 - Systems Software",
  "COT 3100C - Intro to Discrete Structures",
  "CDA 3103 - Computer Logic & Organization",
  "CIS 3360 - Security in Computing",
  "COP 4331C - Processes for Object-Oriented Software Development",

  // Computer Engineering courses
  "EGS 1006C - Intro to Engineering",
  "EGN 1007C - Engineering Concepts and Methods",
  "CDA 3103C - Computer Logic and Organization",
  "CDA 4203C - Computer Architecture",
  "EEL 3004C - Linear Circuits I",
  "EEL 3123C - Linear Circuits II",
  "EEL 3211 - Basic Signals and Systems",
  "EEL 4742C - Embedded Systems",
  "EEL 4768 - Computer Networks",
  "EEL 3801C - Computer Organization",
  "CDA 4630 - Embedded Systems Design",
  "CDA 4410 - Computer Architecture & Organization II",
  "CDA 4253 - Digital Design Fundamentals",

  // Data Science courses
  "STA 4163 - Statistical Methods II",
  "STA 4164 - Statistical Methods III",
  "STA 4241 - Statistical Learning",
  "STA 4364 - Statistical Foundations of DS & AI I",
  "STA 4365 - Statistical Foundations of DS & AI II",
  "STA 4724 - Big Data Analytics Methods",
  "STA 4852 - Applied Time Series",
  "MAP 4112 - Mathematical Foundations for ML & AI",
  "COP 4283 - Data Science Programming",
  "CAP 4611 - Algorithms for Machine Learning",
  "CDA 4203 - Computer Architecture",
  "CIS 4340 - Data Management Technology",
  "ISC 4241 - Data Science I",
  "ISC 4242 - Data Science II",
  "ISC 4551 - Data Graphics and Visualization",
  "ISC 4311 - Predictive Analytics",
  "ISC 4323C - Praxis for Data Science",
  "MHF 3302 - Logic and Proof",
  "ESI 4312 - Deterministic Methods for Operations Research",

  // Information Technology courses
  "CIS 3003 - Fundamentals of Information Technology",
  "CAP 3104 - Human-Computer Interaction",
  "CNT 3004 - Computer Network Concepts",
  "CNT 4603 - System Administration and Maintenance",
  "CNT 4703C - Network Laboratory",
  "CNT 4714 - Enterprise Computing",
  "CIS 4004 - Web-Based Information Technology",
  "CIS 4524 - Managing IT Integration",
  "COP 4910 - Frontiers in Information Technology",
  "CGS 3269 - Computer Architecture Concepts",
  "CGS 3763 - Operating System Concepts",
  "CGS 2545C - Database Concepts",
  "PHI 3626 - Ethics in Science and Technology",
  "CIS 3921 - Careers in IT",
  "CIS 3362 - Cryptography and Information Security",
  "CIS 4361 - Secure Operating Systems and Administration",
  "CIS 4364 - Cyber Defense Analysis",

  // General options
  "Technical Elective",
  "Other",
].sort((a, b) => {
  const specialIds = ["Technical Elective", "Other"];
  const aSpecial = specialIds.includes(a);
  const bSpecial = specialIds.includes(b);
  if (aSpecial && !bSpecial) return 1;
  if (!aSpecial && bSpecial) return -1;
  return a.localeCompare(b);
});

const AVAILABLE_MAJORS = [
  "Computer Science",
  "Computer Engineering",
  "Data Science",
  "Information Technology",
];

const ZODIAC_SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const MBTI_TYPES = [
  "INTJ", "INTP", "ENTJ", "ENTP",
  "INFJ", "INFP", "ENFJ", "ENFP",
  "ISTJ", "ISFJ", "ESTJ", "ESFJ",
  "ISTP", "ISFP", "ESTP", "ESFP"
];

export default function SettingsPage() {
  const router = useRouter();
  const [userData, setUserData] = useState<UserData>({
    firstName: "",
    lastName: "",
    email: "",
    major: "",
    classes: [],
    study_methods: [],
    environment: [],
    zodiac: "",
    mbti: "",
  });

  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string>("");
  const [emailError, setEmailError] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [saveMessage, setSaveMessage] = useState(false);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        const userStr = localStorage.getItem("user");

        let storedUserId = "";
        if (userStr) {
          try {
            const userObj = JSON.parse(userStr);
            storedUserId = userObj.id;
          } catch (e) {
            console.error("Failed to parse user object:", e);
          }
        }

        if (!token || !storedUserId) {
          console.log("No token or userId, redirecting to login");
          router.push("/login");
          return;
        }

        setUserId(storedUserId);

        const res = await fetch(`http://127.0.0.1:5000/user/${storedUserId}`);
        if (!res.ok) {
          console.error("Failed to fetch, status:", res.status);
          throw new Error("Failed to fetch user data");
        }

        const data = await res.json();

        const newUserData = {
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          major: data.major || "",
          classes: Array.isArray(data.classes) ? data.classes : [],
          study_methods: Array.isArray(data.study_methods) ? data.study_methods : [],
          environment: Array.isArray(data.environment) ? data.environment : [],
          zodiac: data.zodiac || "",
          mbti: data.mbti || "",
        };

        setUserData(newUserData);
      } catch (err) {
        console.error("Error loading user data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, [router]);

  const validateEmail = (email: string) => {
    if (!email.toLowerCase().endsWith("@ucf.edu")) {
      setEmailError("Email must be a UCF email (@ucf.edu)");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleInputChange = (field: keyof UserData, value: string | string[]) => {
    const updatedData = { ...userData, [field]: value };
    setUserData(updatedData);

    if (field === "email") {
      setEmailTouched(true);
      validateEmail(value as string);
    }
  };

  const addClass = (course: string) => {
    if (!userData.classes.includes(course)) {
      setUserData({ ...userData, classes: [...userData.classes, course] });
    }
  };

  const removeClass = (course: string) => {
    setUserData({
      ...userData,
      classes: userData.classes.filter((c) => c !== course),
    });
  };

  const toggleStudyMethod = (method: string) => {
    setUserData({
      ...userData,
      study_methods: userData.study_methods.includes(method)
        ? userData.study_methods.filter((m) => m !== method)
        : [...userData.study_methods, method],
    });
  };

  const toggleEnvironment = (env: string) => {
    setUserData({
      ...userData,
      environment: userData.environment.includes(env)
        ? userData.environment.filter((e) => e !== env)
        : [...userData.environment, env],
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await fetch("http://127.0.0.1:5000/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
        }),
      });

      await fetch("http://127.0.0.1:5000/update-major", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          major: userData.major,
        }),
      });

      await fetch("http://127.0.0.1:5000/update-classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          classes: userData.classes,
        }),
      });

      await fetch("http://127.0.0.1:5000/update-preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          study_methods: userData.study_methods,
          collab: [],
          environment: userData.environment,
          zodiac: userData.zodiac,
          mbti: userData.mbti,
        }),
      });

      setSaveMessage(true);
      setTimeout(() => setSaveMessage(false), 3000);
    } catch (err) {
      console.error("Error saving data:", err);
      alert("Error saving changes");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userEmail");
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] flex justify-center items-center">
        <div className="text-black text-lg font-semibold">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl rounded-3xl bg-black/70 border border-white/10 px-6 py-8 md:px-10 md:py-10 shadow-2xl backdrop-blur">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-[#C1CFFB]">
          Account Settings
        </h1>

        <form onSubmit={handleSave} className="flex flex-col space-y-6 text-sm md:text-base">
          {/* PERSONAL INFO SECTION */}
          <div className="border-b border-purple-700/40 pb-6">
            <h2 className="text-xl font-semibold text-[#C1CFFB] mb-4">Personal Information</h2>

            {/* First Name */}
            <div className="mb-4">
              <label className="block mb-2 text-xs md:text-sm text-[#C1CFFB]">First Name</label>
              <input
                type="text"
                value={userData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/40 border border-[#C1CFFB]/40 text-[#C1CFFB] placeholder-[#C1CFFB]/60 focus:outline-none focus:ring-2 focus:ring-[#C1CFFB]/60"
                placeholder="Enter your first name"
              />
            </div>

            {/* Last Name */}
            <div className="mb-4">
              <label className="block mb-2 text-xs md:text-sm text-[#C1CFFB]">Last Name</label>
              <input
                type="text"
                value={userData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/40 border border-[#C1CFFB]/40 text-[#C1CFFB] placeholder-[#C1CFFB]/60 focus:outline-none focus:ring-2 focus:ring-[#C1CFFB]/60"
                placeholder="Enter your last name"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block mb-2 text-xs md:text-sm text-[#C1CFFB]">Email</label>
              <input
                type="email"
                value={userData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                onBlur={() => validateEmail(userData.email)}
                className={`w-full px-3 py-2 rounded-lg bg-black/40 border text-[#C1CFFB] placeholder-[#C1CFFB]/60 focus:outline-none focus:ring-2 focus:ring-[#C1CFFB]/60 ${
                  emailError ? "border-red-500" : "border-[#C1CFFB]/40"
                }`}
                placeholder="Enter your UCF email"
              />
              {emailError && <p className="text-red-400 text-xs mt-1">{emailError}</p>}
              {!emailError && emailTouched && (
                <p className="text-green-400 text-xs mt-1">✓ Valid email</p>
              )}
            </div>
          </div>

          {/* ACADEMIC INFO SECTION */}
          <div className="border-b border-purple-700/40 pb-6">
            <h2 className="text-xl font-semibold text-[#C1CFFB] mb-4">Academic Information</h2>

            {/* Major Dropdown */}
            <div className="mb-4">
              <label className="block mb-2 text-xs md:text-sm text-[#C1CFFB]">Major</label>
              <select
                value={userData.major}
                onChange={(e) => handleInputChange("major", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/40 border border-[#C1CFFB]/40 text-[#C1CFFB] focus:outline-none focus:ring-2 focus:ring-[#C1CFFB]/60"
              >
                <option value="">Select a major</option>
                {AVAILABLE_MAJORS.map((maj) => (
                  <option key={maj} value={maj}>
                    {maj}
                  </option>
                ))}
              </select>
            </div>

            {/* Courses with Add/Remove */}
            <div className="mb-4">
              <label className="block mb-2 text-xs md:text-sm text-[#C1CFFB]">Courses</label>

              <div className="mb-3 p-3 rounded-lg bg-black/40 border border-[#C1CFFB]/30 min-h-10">
                {userData.classes.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {userData.classes.map((course) => (
                      <div
                        key={course}
                        className="bg-[#C1CFFB]/15 text-[#C1CFFB] px-3 py-1 rounded-lg flex items-center gap-2 text-xs md:text-sm"
                      >
                        {course}
                        <button
                          type="button"
                          onClick={() => removeClass(course)}
                          className="text-[#b3a0ff] hover:text-[#C1CFFB] font-bold text-lg leading-none transition-colors"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-xs md:text-sm">No courses added yet</p>
                )}
              </div>

              <select
                onChange={(e) => {
                  if (e.target.value) {
                    addClass(e.target.value);
                    e.target.value = "";
                  }
                }}
                className="w-full px-3 py-2 rounded-lg bg-black/40 border border-[#C1CFFB]/40 text-[#C1CFFB] focus:outline-none focus:ring-2 focus:ring-[#C1CFFB]/60"
                defaultValue=""
              >
                <option value="">+ Add a course</option>
                {AVAILABLE_COURSES.filter((c) => !userData.classes.includes(c)).map(
                  (course) => (
                    <option key={course} value={course}>
                      {course}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          {/* STUDY PREFERENCES SECTION */}
          <div className="border-b border-purple-700/40 pb-6">
            <h2 className="text-xl font-semibold text-[#C1CFFB] mb-4">Study Methods</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {STUDY_METHODS.map((method) => (
                <label key={method} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={userData.study_methods.includes(method)}
                    onChange={() => toggleStudyMethod(method)}
                    className="w-5 h-5 border border-[#C1CFFB]/50 rounded bg-black/40"
                  />
                  <span className="text-sm text-[#C1CFFB]">{method}</span>
                </label>
              ))}
            </div>
          </div>

          {/* STUDY ENVIRONMENT SECTION */}
          <div className="border-b border-purple-700/40 pb-6">
            <h2 className="text-xl font-semibold text-[#C1CFFB] mb-4">Study Environment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ENVIRONMENTS.map((env) => (
                <label key={env} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={userData.environment.includes(env)}
                    onChange={() => toggleEnvironment(env)}
                    className="w-5 h-5 border border-[#C1CFFB]/50 rounded bg-black/40"
                  />
                  <span className="text-sm text-[#C1CFFB]">{env}</span>
                </label>
              ))}
            </div>
          </div>

          {/* PERSONALITY SECTION */}
          <div className="pb-6">
            <h2 className="text-xl font-semibold text-[#C1CFFB] mb-4">Personality (Optional)</h2>

            {/* Zodiac Sign */}
            <div className="mb-4">
              <label className="block mb-2 text-xs md:text-sm text-[#C1CFFB]">
                Zodiac Sign
              </label>
              <select
                value={userData.zodiac}
                onChange={(e) => handleInputChange("zodiac", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/40 border border-[#C1CFFB]/40 text-[#C1CFFB] focus:outline-none focus:ring-2 focus:ring-[#C1CFFB]/60"
              >
                <option value="">Select your zodiac sign</option>
                {ZODIAC_SIGNS.map((sign) => (
                  <option key={sign} value={sign}>
                    {sign}
                  </option>
                ))}
              </select>
            </div>

            {/* MBTI Type */}
            <div className="mb-4">
              <label className="block mb-2 text-xs md:text-sm text-[#C1CFFB]">
                MBTI Personality Type
              </label>
              <select
                value={userData.mbti}
                onChange={(e) => handleInputChange("mbti", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black/40 border border-[#C1CFFB]/40 text-[#C1CFFB] focus:outline-none focus:ring-2 focus:ring-[#C1CFFB]/60"
              >
                <option value="">Select your MBTI type</option>
                {MBTI_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {saveMessage && (
            <div className="text-center text-[#b3a0ff] text-sm font-medium">
              ✓ Changes saved
            </div>
          )}

          {/* BUTTONS */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 bg-[#C1CFFB] hover:bg-[#b3a0ff] text-black font-semibold py-2 rounded-lg transition"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="flex-1 bg-[#C1CFFB] hover:bg-[#b3a0ff] text-black font-semibold py-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
