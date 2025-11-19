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

// ===== FIXED: Unique course names (no duplicates) matching class pages format =====
const AVAILABLE_COURSES = [
  // Core classes
  "BSC 2010C - Biology I",
  "BSC 2011C - Biology II",
  "CHM 2045C - Chemistry Fundamentals I",
  "CHM 2046 - Chemistry Fundamentals II",
  "PHY 2048C - Physics I with Calculus",
  "PHY 2049C - Physics II with Calculus",
  "MAC 2311C - Calculus I",
  "MAC 2312 - Calculus II",
  "MAC 2313 - Calculus III",
  "MAP 2302 - Differential Equations",
  "MAS 3105 - Matrix & Linear Algebra",
  "MAS 3106 - Linear Algebra",
  "STA 2023 - Statistical Methods I",
  "ENC 3241 - Technical Writing",
  // Computer Science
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
  // Computer Engineering (unique to CE)
  "EGN 3211 - Circuits I",
  "EGN 3212 - Circuits II",
  "EGN 3311 - Logic Design",
  "EGN 3321 - Computer Architecture",
  "CDA 3101 - Computer Organization",
  // Data Science (unique to DS)
  "STA 4321 - Introduction to Probability",
  "STA 4322 - Introduction to Statistics",
  "COP 4283 - Data Science Programming",
  "STA 4504 - Bayesian Statistics",
  "MAP 4413 - Numerical Analysis",
  // Information Technology (unique to IT)
  "CIS 3003 - Fundamentals of Information Technology",
  "CIS 3362 - Cryptography and Information Security",
  "CIS 4361 - Secure Operating Systems and Administration",
  "CIS 4364 - Cyber Defense Analysis",
  "CNT 3004 - Computer Network Concepts",
  "CNT 4703 - Design & Implementation of Comp Comm Network",
  // General
  "Technical Elective",
  "Other",
];

// ===== FIXED: Only 4 majors to match backend =====
const AVAILABLE_MAJORS = [
  "Computer Science",
  "Computer Engineering",
  "Data Science",
  "Information Technology",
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
  });

  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string>("");
  const [emailError, setEmailError] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [saveMessage, setSaveMessage] = useState(false);

  // Load user data on mount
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

        console.log("Fetching user data for ID:", storedUserId);
        const res = await fetch(`http://127.0.0.1:5000/user/${storedUserId}`);
        
        if (!res.ok) {
          console.error("Failed to fetch, status:", res.status);
          throw new Error("Failed to fetch user data");
        }

        const data = await res.json();
        console.log("Backend returned:", data);

        const newUserData = {
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          major: data.major || "",
          classes: Array.isArray(data.classes) ? data.classes : [],
          study_methods: Array.isArray(data.study_methods) ? data.study_methods : [],
          environment: Array.isArray(data.environment) ? data.environment : [],
        };

        console.log("Setting state to:", newUserData);
        setUserData(newUserData);
      } catch (err) {
        console.error("Error loading user data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, [router]);

  // Email validation
  const validateEmail = (email: string) => {
    if (!email.toLowerCase().endsWith("@ucf.edu")) {
      setEmailError("Email must be a UCF email (@ucf.edu)");
      return false;
    }
    setEmailError("");
    return true;
  };

  // Handle input changes - just update state, no saving
  const handleInputChange = (field: keyof UserData, value: string | string[]) => {
    const updatedData = { ...userData, [field]: value };
    setUserData(updatedData);

    if (field === "email") {
      setEmailTouched(true);
      validateEmail(value as string);
    }
  };

  // Add class
  const addClass = (course: string) => {
    if (!userData.classes.includes(course)) {
      setUserData({ ...userData, classes: [...userData.classes, course] });
    }
  };

  // Remove class
  const removeClass = (course: string) => {
    setUserData({
      ...userData,
      classes: userData.classes.filter((c) => c !== course),
    });
  };

  // Toggle study method
  const toggleStudyMethod = (method: string) => {
    setUserData({
      ...userData,
      study_methods: userData.study_methods.includes(method)
        ? userData.study_methods.filter((m) => m !== method)
        : [...userData.study_methods, method],
    });
  };

  // Toggle environment
  const toggleEnvironment = (env: string) => {
    setUserData({
      ...userData,
      environment: userData.environment.includes(env)
        ? userData.environment.filter((e) => e !== env)
        : [...userData.environment, env],
    });
  };

  // Handle Save Changes button - save to backend and show message
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      console.log("Saving data:", userData);

      // Update profile (firstName, lastName, email)
      const profileRes = await fetch("http://127.0.0.1:5000/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
        }),
      });
      console.log("Profile update response:", profileRes.status);
      if (!profileRes.ok) {
        throw new Error("Failed to update profile");
      }

      // Update major
      if (userData.major) {
        const majorRes = await fetch("http://127.0.0.1:5000/update-major", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId,
            major: userData.major,
          }),
        });
        console.log("Major update response:", majorRes.status);
      }

      // Update classes
      const classRes = await fetch("http://127.0.0.1:5000/update-classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          classes: userData.classes,
        }),
      });
      console.log("Classes update response:", classRes.status);

      // Update preferences (study methods and environment)
      const prefRes = await fetch("http://127.0.0.1:5000/update-preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          study_methods: userData.study_methods,
          collab: [],
          environment: userData.environment,
        }),
      });
      console.log("Preferences update response:", prefRes.status);

      console.log("All data saved successfully");
      
      // Show message
      setSaveMessage(true);
      setTimeout(() => setSaveMessage(false), 3000);
    } catch (err) {
      console.error("Error saving data:", err);
      alert("Error saving changes");
    }
  };

  // Handle logout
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
    <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center">
      <div className="bg-black w-full max-w-lg rounded-2xl p-8 shadow-xl border border-purple-700/40 relative">
        <h1 className="text-3xl font-bold text-center mb-6 text-[#C1CFFB]">Account Settings</h1>

        <form onSubmit={handleSave} className="flex flex-col space-y-4">
          {/* Input area for FIRST NAME */}
          <div>
            <label className="block mb-1 text-sm text-[#C1CFFB]">First Name</label>
            <input
              type="text"
              className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
              placeholder="Enter your first name"
            />
          </div>

        <form onSubmit={handleSave} className="flex flex-col space-y-6">
          
          {/* PERSONAL INFO SECTION */}
          <div className="border-b border-purple-700/40 pb-6">
            <h2 className="text-xl font-semibold text-[#C1CFFB] mb-4">Personal Information</h2>

            {/* First Name */}
            <div className="mb-4">
              <label className="block mb-2 text-sm text-[#C1CFFB]">First Name</label>
              <input
                type="text"
                value={userData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
                placeholder="Enter your first name"
              />
            </div>

            {/* Last Name */}
            <div className="mb-4">
              <label className="block mb-2 text-sm text-[#C1CFFB]">Last Name</label>
              <input
                type="text"
                value={userData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
                placeholder="Enter your last name"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block mb-2 text-sm text-[#C1CFFB]">Email</label>
              <input
                type="email"
                value={userData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                onBlur={() => validateEmail(userData.email)}
                className={`w-full p-2 rounded-lg bg-black border text-[#C1CFFB] ${
                  emailError ? "border-red-500" : "border-[#C1CFFB]"
                }`}
                placeholder="Enter your UCF email"
              />
              {emailError && <p className="text-red-400 text-xs mt-1">{emailError}</p>}
              {!emailError && emailTouched && <p className="text-green-400 text-xs mt-1">✓ Valid email</p>}
            </div>
          </div>

          {/* ACADEMIC INFO SECTION */}
          <div className="border-b border-purple-700/40 pb-6">
            <h2 className="text-xl font-semibold text-[#C1CFFB] mb-4">Academic Information</h2>

            {/* Major Dropdown */}
            <div className="mb-4">
              <label className="block mb-2 text-sm text-[#C1CFFB]">Major</label>
              <select
                value={userData.major}
                onChange={(e) => handleInputChange("major", e.target.value)}
                className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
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
              <label className="block mb-2 text-sm text-[#C1CFFB]">Courses</label>
              
              {/* Current Courses */}
              <div className="mb-3 p-3 rounded-lg bg-black/50 border border-[#C1CFFB]/30 min-h-10">
                {userData.classes.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {userData.classes.map((course) => (
                      <div
                        key={course}
                        className="bg-[#C1CFFB]/20 text-[#C1CFFB] px-3 py-1 rounded-lg flex items-center gap-2 text-sm"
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
                  <p className="text-gray-400 text-sm">No courses added yet</p>
                )}
              </div>

              {/* Add Course Dropdown */}
              <select
                onChange={(e) => {
                  if (e.target.value) {
                    addClass(e.target.value);
                    e.target.value = "";
                  }
                }}
                className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
                defaultValue=""
              >
                <option value="">+ Add a course</option>
                {AVAILABLE_COURSES.filter((c) => !userData.classes.includes(c)).map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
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
                    className="w-5 h-5 border border-[#C1CFFB]/50 rounded"
                  />
                  <span className="text-sm text-[#C1CFFB]">{method}</span>
                </label>
              ))}
            </div>
          </div>

          {/* STUDY ENVIRONMENT SECTION */}
          <div className="pb-6">
            <h2 className="text-xl font-semibold text-[#C1CFFB] mb-4">Study Environment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ENVIRONMENTS.map((env) => (
                <label key={env} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={userData.environment.includes(env)}
                    onChange={() => toggleEnvironment(env)}
                    className="w-5 h-5 border border-[#C1CFFB]/50 rounded"
                  />
                  <span className="text-sm text-[#C1CFFB]">{env}</span>
                </label>
              ))}
            </div>
          </div>

          {/* SAVE MESSAGE - Only shows when Save Changes is clicked */}
          {saveMessage && (
            <div className="text-center text-[#b3a0ff] text-sm font-medium">
              ✓ Changes saved
            </div>
          )}

          {/* BUTTONS */}
          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-[#C1CFFB] hover:bg-[#b3a0ff] text-black font-semibold p-2 rounded-lg transition"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="flex-1 bg-[#C1CFFB] hover:bg-[#b3a0ff] text-black font-semibold p-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}