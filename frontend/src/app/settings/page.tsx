"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [courses, setCourses] = useState<string[]>([]);
  const [newCourse, setNewCourse] = useState("");
  const [showSaved, setShowSaved] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleAddCourse = () => {
    const trimmed = newCourse.trim();
    if (trimmed && !courses.includes(trimmed)) {
      setCourses([...courses, trimmed]);
      setNewCourse("");
    }
  };

  const handleRemoveCourse = (course: string) => {
    setCourses(courses.filter((c) => c !== course));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-6">
      <div className="bg-purple-950/40 w-full max-w-lg rounded-2xl p-8 shadow-xl border border-purple-700/40 relative">
        <h1 className="text-3xl font-bold text-center mb-6 text-purple-300">Account Settings</h1>

        {/* Success Message */}
        {showSaved && (
          <div className="absolute top-4 right-4 bg-green-600/80 px-3 py-2 rounded-lg text-sm font-semibold">
            ✅ Saved successfully!
          </div>
        )}

        <form onSubmit={handleSave} className="flex flex-col space-y-4">
          {/* First Name */}
          <div>
            <label className="block mb-1 text-sm text-purple-200">First Name</label>
            <input
              type="text"
              className="w-full p-2 rounded-lg bg-purple-900/50 border border-purple-600 text-white"
              placeholder="Enter your first name"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-1 text-sm text-purple-200">Last Name</label>
            <input
              type="text"
              className="w-full p-2 rounded-lg bg-purple-900/50 border border-purple-600 text-white"
              placeholder="Enter your last name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm text-purple-200">Email</label>
            <input
              type="email"
              className="w-full p-2 rounded-lg bg-purple-900/50 border border-purple-600 text-white"
              placeholder="Enter your email"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block mb-1 text-sm text-purple-200">Username</label>
            <input
              type="text"
              className="w-full p-2 rounded-lg bg-purple-900/50 border border-purple-600 text-white"
              placeholder="Enter your username"
            />
          </div>

          {/* Password with SVG Eye Toggle */}
          <div>
            <label className="block mb-1 text-sm text-purple-200">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full p-2 rounded-lg bg-purple-900/50 border border-purple-600 text-white pr-10"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-purple-300 hover:text-purple-100"
              >
                {showPassword ? (
                  // Eye Slash (password visible)
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10a9.964 9.964 0 014.09-7.872m1.558 1.558A9.96 9.96 0 0112 5c5.523 0 10 4.477 10 10 0 1.523-.368 2.957-1.02 4.26M3 3l18 18"
                    />
                  </svg>
                ) : (
                  // Eye (password hidden)
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Major */}
          <div>
            <label className="block mb-1 text-sm text-purple-200">Major</label>
            <input
              type="text"
              className="w-full p-2 rounded-lg bg-purple-900/50 border border-purple-600 text-white"
              placeholder="Enter your major"
            />
          </div>

          {/* Courses (Multiple) */}
          <div>
            <label className="block mb-1 text-sm text-purple-200">Courses</label>
            <div className="flex space-x-2 mb-2">
              <input
                type="text"
                value={newCourse}
                onChange={(e) => setNewCourse(e.target.value)}
                className="flex-1 p-2 rounded-lg bg-purple-900/50 border border-purple-600 text-white"
                placeholder="Type a course (e.g. COP3502)"
              />
              <button
                type="button"
                onClick={handleAddCourse}
                className="px-4 py-2 bg-purple-700 hover:bg-purple-600 rounded-lg text-sm font-semibold"
              >
                Add
              </button>
            </div>

            {/* Display Added Courses */}
            <div className="flex flex-wrap gap-2">
              {courses.map((course) => (
                <div
                  key={course}
                  className="flex items-center bg-purple-800/60 border border-purple-600 px-3 py-1 rounded-full text-sm"
                >
                  {course}
                  <button
                    type="button"
                    onClick={() => handleRemoveCourse(course)}
                    className="ml-2 text-purple-300 hover:text-red-400 font-bold"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-purple-700 hover:bg-purple-600 p-2 rounded-lg text-white font-semibold"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
