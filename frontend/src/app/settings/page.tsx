"use client"
export default function SettingsPage() {

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();//prevents the page from reloading
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-white flex justify-center items-center p-6">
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

          {/* Input area for LAST NAME */}
          <div>
            <label className="block mb-1 text-sm text-[#C1CFFB]">Last Name</label>
            <input
              type="text"
              className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
              placeholder="Enter your last name"
            />
          </div>

          {/* Input area for EMAIL */}
          <div>
            <label className="block mb-1 text-sm text-[#C1CFFB]">Email</label>
            <input
              type="email"
              className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
              placeholder="Enter your email"
            />
          </div>

          {/* Input area for USERNAME */}
          <div>
            <label className="block mb-1 text-sm text-[#C1CFFB]">Username</label>
            <input
              type="text"
              className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
              placeholder="Enter your username"
            />
          </div>

          {/* Input area for PASSWORD */}
          <div>
            <label className="block mb-1 text-sm text-[#C1CFFB]">Password</label>
              <input
                type= "password"
                className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB] pr-10"
                placeholder="Enter your password"
              />
          </div>

          {/* Input area for MAJOR */}
          <div>
            <label className="block mb-1 text-sm text-[#C1CFFB]">Major</label>
            <input
              type="text"
              className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
              placeholder="Enter your major"
            />
          </div>

          {/* Input area for COURSES */}
          <div>
            <label className="block mb-1 text-sm text-[#C1CFFB]">Courses</label>
            <input
              type="text"
              className="w-full p-2 rounded-lg bg-black border border-[#C1CFFB] text-[#C1CFFB]"
              placeholder="Type your courses (e.g. COP 3502, CIS 3360, etc)"
              />
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-[#C1CFFB] hover:bg-[#b3a0ff] p-2 rounded-lg text-black font-semibold">
            Save Changes
          </button>

          {/* Logout Button */}
          <button
            type="button"
            className="w-full mt-4 bg-[#C1CFFB] hover:bg-[#b3a0ff] p-2 rounded-lg text-black font-semibold" >
            Logout
          </button>
        </form>
      </div>
    </div>
  );
}
