"use client";
import { useEffect, useState } from "react";
import Link from "next/link";


const lavender = "#C1CFFB";


const recommended = [
  { id: 1, name: "Alex R.", email: "alex@ucf.edu", course: "COP 3502", overlap: "MWF 2–3pm", score: 92 },
  { id: 2, name: "Nina P.", email: "nina@ucf.edu", course: "Discrete Math", overlap: "T/Th 10–11am", score: 88 },
  { id: 3, name: "Sam T.", email: "sam@ucf.edu", course: "Linear Algebra", overlap: "Sat 12–2pm", score: 84 },
];

const sessions = [
  { id: 1, title: "COP 3502 – Arrays Review", when: "Tomorrow • 5:00 PM", where: "Library 3rd Floor" },
  { id: 2, title: "Discrete Math – Proofs", when: "Fri • 2:30 PM", where: "ENG2 102" },
];

const messages = [
  { id: 1, from: "Nina", text: "Hey! Want to pair for HW3?", time: "2h" },
  { id: 2, from: "Alex", text: "I can meet after class today.", time: "1d" },
];

interface Match {
  name: string;
  email: string;
  major: string;
  study_methods: string[];
  environment: string[];
  similarities: number;
}

// what the API returns from Mongo
interface UserApi {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  major: string;
}

// what is stored in React state
interface UserData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  major: string;
}

interface Message {
  sender: string;
  recipient: string;
  message: string;
  timestamp: string;
  isRead?: boolean; // optional for older messages
}

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData>({id: ' ', firstName: '', lastName: '', major: '', email: '' });
  const [matches, setMatches] = useState<Match[]>([]);
  const [isLoadingMatches, setIsLoadingMatches] = useState(true);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
   const[unreadCount, setUnreadCount] = useState(0); // getting unread count

  useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user") || '{}');
  setUserData(user);
  
  // Fetch matches and user info 
  if (user.id) {
    fetchUser(user.id)
    fetchMatches(user.id);
  }


  if (!user.email) {
    console.warn("[dashboard] no email, skipping unread polling");
    return;
  }

  // 1) Fetch unread once immediately
  fetchUnreadFromMessages(user.email);

  // 2) Poll every 1 second to check for new messages
  const interval = setInterval(() => {
    fetchUnreadFromMessages(user.email);
  }, 1000);

  return () => clearInterval(interval);
}, []);

async function fetchMatches(userId: string) {
  try {
    const response = await fetch(`http://127.0.0.1:5000/get-matches?userId=${userId}`);
    const data = await response.json();
    
    if (response.ok) {
      setMatches(data);
    }
  } catch (error) {
    console.error("Error fetching matches:", error);
  } finally {
    setIsLoadingMatches(false);
  }
}

// Fetch user data

  async function fetchUser(userID: string){
    try{
      const res = await fetch(`http://127.0.0.1:5000/user/${userID}`, {
        method: "GET",
        headers:{
          "Content-Type": "application/json",
        },
      });

      const data: UserApi= await res.json();
      
      if(res.ok){
        setUserData({
          id: data._id,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          major: data.major,
        });
      }

    }catch(err){
      console.error("Error Fetching User Profile:", err)
    }finally{
      setIsLoadingUser(false);
    }
  }

  // Fetching the number of unread messages 
  async function fetchUnreadFromMessages(email: string) {
  try {
    console.log("[unread] fetching messages for", email);
    const res = await fetch("http://127.0.0.1:5000/messages");

    console.log("[unread] /messages status:", res.status);

    if (!res.ok) {
      console.error("Failed to fetch messages for unread count");
      return;
    }

    const data: Message[] = await res.json();

    // Count messages *to* this user that are not read
    const count = data.filter(
      (m) => m.recipient === email && m.isRead === false
    ).length;

    console.log("[unread] computed unreadCount:", count);

    setUnreadCount(count);
  } catch (err) {
    console.error("Error computing unread count from messages:", err);
  }
}

  return (
    <div className="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center">   
      
      <header className="mb-12 flex justify-center">
        <div className="w-full mt-10 bg-[#1f2235]/90 border-white/50 rounded-xl shadow px-8 py-6 text-center mb-6">
          <h1 className="text-3xl text-[#c1cffb] md:text-6xl font-extrabold tracking-tight text-center">
            Welcome back!
            </h1>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 mb-8">
        {/* Avatar card */}
        <div className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50 flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-[#c1cffb] flex items-center justify-center text-black font-bold text-2xl">
            {userData.firstName?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <p className="font-semibold text-2xl text-[#c1cffb]">{userData.firstName.charAt(0).toUpperCase() + userData.firstName.slice(1) || 'User'}</p>
            <p className="text-base text-gray-300">{userData.major || 'No major selected'}</p>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50">
          <h2 className="font-semibold text-2xl mb-2">Notifications</h2>
          <ul className="text-base text-gray-200 space-y-2">
            <li>🔔 You have {matches.length} new matches</li>
            <li>🔔 You have {unreadCount} unread messages</li> {/*  could change to # of messages*/}
            <li>🔔 Your profile is 80% complete</li>
          </ul>
        </div>

        {/* Message Board card */}
        <div className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50">
          <h2 className="font-semibold text-2xl mb-2">Message Board</h2>
          <p className="text-base text-gray-200 mb-3">
            Ask questions and talk with others.
          </p>
          <Link 
                 href="/messages"
                 className="text-black bg-[#C1CFFB] px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-[#b3a0ff]">
                  Message
                </Link>
        </div>

        {/* Edit Profile card */}
        <div className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50">
          <h2 className="font-semibold text-2xl mb-2">Edit Profile</h2>
          <p className="text-base text-gray-200 mb-3">Update your info.</p>
          <Link
            href="/settings"
            className="bg-[#c1cffb] px-4 py-2 rounded-lg text-base text-black inline-block hover:bg-[#b6c4f5] shadow transition"
          >
            Edit Profile
          </Link>
        </div>
      </div>

      <div className="px-6 mb-8">
        <div className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50">
          <h2 className="font-semibold text-3xl mb-3">Your Matches</h2>

          {matches.length === 0 && (
            <p className="text-[#c1cffb] text-lg">No matches yet.</p>
          )}

          <div className="space-y-4">
            {matches.map((m) => (
              <div
                key={m.email}
                className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50"
              >
                {/* Top row: Name, Major, Similarities, Message button */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <p className="font-semibold text-lg text-[#C1CFFB]">{m.name}</p>
                    <p className="text-base text-gray-400">{m.major}</p>
                    <p className="text-sm text-gray-300 mt-1">
                      {m.similarities} profile similarities
                    </p>
                  </div>
                  <Link 
                    href={`/messages?with=${encodeURIComponent(m.email)}`}
                    className="text-black bg-[#C1CFFB] px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-[#b3a0ff] whitespace-nowrap ml-4"
                  >
                    Message
                  </Link>
                </div>

                {/* Study Methods Tags */}
                {m.study_methods && m.study_methods.length > 0 && (
                  <div className="mb-2">
                    <p className="text-xs text-gray-400 mb-1">Study Methods:</p>
                    <div className="flex flex-wrap gap-1">
                      {m.study_methods.map((method) => (
                        <span
                          key={method}
                          className="inline-block bg-[#C1CFFB]/20 text-[#C1CFFB] px-2 py-1 rounded text-xs font-medium border border-[#C1CFFB]/40"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Environment Tags */}
                {m.environment && m.environment.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Study Environment:</p>
                    <div className="flex flex-wrap gap-1">
                      {m.environment.map((env) => (
                        <span
                          key={env}
                          className="inline-block bg-[#b3a0ff]/20 text-[#b3a0ff] px-2 py-1 rounded text-xs font-medium border border-[#b3a0ff]/40"
                        >
                          {env}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ROW 3: STUDY RESOURCES + WEEKLY GOAL + PLAYLIST */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pb-10">
        {/* Study Resources */}
        <div className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50">
          <h3 className="font-semibold text-2xl mb-2">Study Resources</h3>
          <p className="text-base text-gray-200 mb-3">
            Helpful links to boost your studying:
          </p>
          <ul className="text-base text-gray-200 space-y-2">
            <li>📘 Khan Academy</li>
            <li>🧠 LeetCode</li>
            <li>📝 Quizlet</li>
            <li>📂 Your Notes Folder</li>
          </ul>
        </div>

        {/* Weekly Goal */}
        <div className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50">
          <h3 className="font-semibold text-2xl mb-3">Weekly Goal</h3>
          <p className="text-base text-gray-200 mb-2">120 / 300 minutes</p>
          <div className="w-full h-3 bg-gray-600 rounded-full overflow-hidden">
            <div className="h-full bg-[#c1cffb] w-[40%]" />
          </div>
        </div>

        {/* Study Playlist */}
        <div className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50">
          <h3 className="font-semibold text-2xl mb-2">Study Playlist</h3>
          <p className="text-base text-gray-200 mb-3">
            LoFi Beats for Studying
          </p>
          <a
            href="https://open.spotify.com/playlist/5faYtM27gyalez1RWtaFB6"
            className="bg-[#c1cffb] px-4 py-2 rounded-lg text-base text-black inline-block hover:bg-[#b6c4f5] shadow transition"
          >
            🎧 Listen Now
          </a>
        </div>
      </div>
    </div>
  );
         
}