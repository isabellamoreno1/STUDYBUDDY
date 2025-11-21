"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Match {
  name: string;
  email: string;
  major: string;
  study_methods: string[];
  environment: string[];
  zodiac?: string;
  mbti?: string;
  similarities: number;
}

interface UserApi {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  major: string;
}

interface UserData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  major: string;
  zodiac?: string;
  mbti?: string;
}

interface Message {
  sender: string;
  recipient: string;
  message: string;
  timestamp: string;
  isRead?: boolean;
}

interface ConversationSummary {
  otherEmail: string;
  unreadCount: number;
}

const ZODIAC_SYMBOLS: { [key: string]: string } = {
  Aries: "♈",
  Taurus: "♉",
  Gemini: "♊",
  Cancer: "♋",
  Leo: "♌",
  Virgo: "♍",
  Libra: "♎",
  Scorpio: "♏",
  Sagittarius: "♐",
  Capricorn: "♑",
  Aquarius: "♒",
  Pisces: "♓",
};

function displayNameFromEmail(email: string): string {
  const [localPart] = email.split("@");
  if (!localPart) return email;

  return localPart
    .replace(/\./g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function getNameFromEmail(email: string, users: UserApi[]): string {
  const u = users.find((user) => user.email === email);
  if (!u) return displayNameFromEmail(email);
  return `${u.firstName} ${u.lastName}`;
}

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData>({
    id: " ",
    firstName: "",
    lastName: "",
    major: "",
    email: "",
    zodiac: "",
    mbti: "",
  });

  const [matches, setMatches] = useState<Match[]>([]);
  const [isLoadingMatches, setIsLoadingMatches] = useState(true);
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  const [unreadCount, setUnreadCount] = useState(0);
  const [conversationEmails, setConversationEmails] = useState<string[]>([]);
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [users, setUsers] = useState<UserApi[]>([]);

  const [goals, setGoals] = useState<{ text: string; completed: boolean }[]>([]);
  const [newGoal, setNewGoal] = useState("");


  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setUserData(user);

    if (user.id) {
      fetchUser(user.id);
      fetchMatches(user.id);
    }

    fetchUsersList();

    if (!user.email) {
      console.warn("[dashboard] no email, skipping unread polling");
      return;
    }

    fetchUnreadFromMessages(user.email);

    const interval = setInterval(() => {
      fetchUnreadFromMessages(user.email);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!userData.email) return;

    fetchMessageSummary(userData.email);

    const interval = setInterval(() => {
      fetchMessageSummary(userData.email);
    }, 5000);

    return () => clearInterval(interval);
  }, [userData.email]);

  async function fetchMatches(userId: string) {
    try {
      const response = await fetch(
        `http://127.0.0.1:5000/get-matches?userId=${userId}`
      );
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

  async function fetchUser(userID: string) {
    try {
      const res = await fetch(`http://127.0.0.1:5000/user/${userID}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data: any = await res.json();

      if (res.ok) {
        setUserData({
          id: data._id,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          major: data.major,
          zodiac: data.zodiac || "",
          mbti: data.mbti || "",
        });
      }
    } catch (err) {
      console.error("Error Fetching User Profile:", err);
    } finally {
      setIsLoadingUser(false);
    }
  }

  async function fetchUnreadFromMessages(email: string) {
    try {
      const res = await fetch("http://127.0.0.1:5000/messages");

      if (!res.ok) {
        console.error("Failed to fetch messages for unread count");
        return;
      }

      const data: Message[] = await res.json();

      const unread = data.filter(
        (m) => m.recipient === email && m.isRead === false
      ).length;
      setUnreadCount(unread);

      const convMap = new Map<string, { unreadCount: number }>();

      data.forEach((m) => {
        if (m.sender !== email && m.recipient !== email) return;

        const other = m.sender === email ? m.recipient : m.sender;
        const current = convMap.get(other) || { unreadCount: 0 };

        if (m.recipient === email && m.isRead === false) {
          current.unreadCount += 1;
        }

        convMap.set(other, current);
      });

      const convList: ConversationSummary[] = Array.from(
        convMap.entries()
      ).map(([otherEmail, { unreadCount }]) => ({
        otherEmail,
        unreadCount,
      }));

      setConversations(convList);
      setConversationEmails(convList.map((c) => c.otherEmail));
    } catch (err) {
      console.error("Error computing message summary:", err);
    }
  }

  async function fetchMessageSummary(email: string) {
    try {
      const res = await fetch("http://127.0.0.1:5000/messages");
      if (!res.ok) {
        console.error("Failed to fetch messages for summary");
        return;
      }

      const data: Message[] = await res.json();

      const unread = data.filter(
        (m) => m.recipient === email && m.isRead === false
      ).length;
      setUnreadCount(unread);

      const others = new Set<string>();
      data.forEach((m) => {
        if (m.sender === email) others.add(m.recipient);
        if (m.recipient === email) others.add(m.sender);
      });
      setConversationEmails(Array.from(others));
    } catch (err) {
      console.error("Error fetching message summary:", err);
    }
  }

  async function fetchUsersList() {
    try {
      const res = await fetch("http://127.0.0.1:5000/users");
      if (res.ok) {
        const data: UserApi[] = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error("Error fetching all users:", err);
    }
  }

  const visibleMatches = matches.filter(
    (m) => !conversationEmails.includes(m.email)
  );

  
  useEffect(() => {
    const savedGoals = localStorage.getItem("weeklyGoals");
    if (savedGoals) setGoals(JSON.parse(savedGoals));
  }, []);

  useEffect(() => {
    localStorage.setItem("weeklyGoals", JSON.stringify(goals));
  }, [goals]);

  function addGoal() {
    if (!newGoal.trim()) return;
  
    setGoals([...goals, { text: newGoal.trim(), completed: false }]);
    setNewGoal("");
  }
  
  function toggleGoal(index: number) {
    const updated = [...goals];
    updated[index].completed = !updated[index].completed;
    setGoals(updated);
  }
  
  function removeGoal(index: number) {
    const updated = [...goals];
    updated.splice(index, 1);
    setGoals(updated);
  }

  return (
    <div className="min-h-screen mesh-bg text-[#C1CFFB] flex flex-col">
      <header className="flex justify-center">
        <div className="w-full mt-4 max-w-5xl bg-[#1f2235]/90 border border-white/20 rounded-3xl shadow-2xl px-8 py-6 text-center backdrop-blur">
          <h1 className="text-3xl text-[#c1cffb] md:text-6xl font-extrabold tracking-tight text-center">
            Welcome back!
          </h1>
        </div>
      </header>

      {/* ROW 1 */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
        {/* Avatar card */}
        <div className="bg-[#1f2235]/90 border border-white/15 rounded-3xl shadow-2xl p-4 flex items-center gap-4 backdrop-blur">
          <div className="h-12 w-12 rounded-full bg-[#c1cffb] flex items-center justify-center text-black font-bold text-2xl">
            {userData.firstName?.[0]?.toUpperCase() || "U"}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-2xl text-[#c1cffb]">
              {userData.firstName
                ? userData.firstName.charAt(0).toUpperCase() +
                  userData.firstName.slice(1)
                : "User"}
            </p>
            <p className="text-base text-gray-300">
              {userData.major || "No major selected"}
            </p>
            {(userData.zodiac || userData.mbti) && (
              <p className="text-sm text-gray-400 mt-1">
                {userData.zodiac && ZODIAC_SYMBOLS[userData.zodiac]}{" "}
                {userData.zodiac}
                {userData.zodiac && userData.mbti && " • "}
                {userData.mbti}
              </p>
            )}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-[#1f2235]/90 border border-white/15 rounded-3xl shadow-2xl p-4 backdrop-blur">
          <h2 className="font-semibold text-2xl mb-2">Notifications</h2>
          <ul className="text-base text-gray-200 space-y-2">
            <li>🔔 You have {visibleMatches.length} new matches</li>
            <li>🔔 You have {unreadCount} unread messages</li>
          </ul>
        </div>

        {/* Edit Profile */}
        <div className="bg-[#1f2235]/90 border border-white/15 rounded-3xl shadow-2xl p-4 backdrop-blur">
          <h2 className="font-semibold text-2xl mb-2">Profile & Settings</h2>
          <p className="text-base text-gray-200 mb-3">
            Update your classes, major, and preferences
          </p>
          <Link
            href="/settings"
            className="bg-[#c1cffb] px-4 py-2 rounded-lg text-base text-black inline-block hover:bg-[#b6c4f5] shadow transition"
          >
            Edit Profile
          </Link>
        </div>
      </div>

      {/* ROW 2: Matches + Conversations */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 mb-6">
        {/* Matches List */}
        <div className="bg-[#1f2235]/90 border border-white/15 rounded-3xl shadow-2xl p-4 h-[600px] flex flex-col backdrop-blur">
          <h2 className="font-semibold text-3xl mb-3">Your Matches</h2>

          {visibleMatches.length === 0 && (
            <p className="text-[#c1cffb] text-lg">No matches yet.</p>
          )}

          <div className="space-y-4 overflow-y-auto pr-2 flex-1">
            {visibleMatches.map((m) => (
              <div
                key={m.email}
                className="bg-black/40 border border-white/10 rounded-2xl p-4 shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <p className="font-semibold text-lg text-[#C1CFFB]">
                      {m.name}
                    </p>
                    <p className="text-base text-gray-400">{m.major}</p>

                    {(m.zodiac || m.mbti) && (
                      <p className="text-sm text-gray-400 mt-0.5">
                        {m.zodiac && ZODIAC_SYMBOLS[m.zodiac]} {m.zodiac}
                        {m.zodiac && m.mbti && " • "}
                        {m.mbti}
                      </p>
                    )}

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

                {m.study_methods && m.study_methods.length > 0 && (
                  <div className="mb-2">
                    <p className="text-xs text-gray-400 mb-1">Study Methods:</p>
                    <div className="flex flex-wrap gap-1">
                      {m.study_methods.map((method) => (
                        <span
                          key={method}
                          className="inline-block bg-[#C1CFFB]/15 text-[#C1CFFB] px-2 py-1 rounded text-xs font-medium border border-[#C1CFFB]/40"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {m.environment && m.environment.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-400 mb-1">
                      Study Environment:
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {m.environment.map((env) => (
                        <span
                          key={env}
                          className="inline-block bg-[#b3a0ff]/15 text-[#b3a0ff] px-2 py-1 rounded text-xs font-medium border border-[#b3a0ff]/40"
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

        {/* Conversations List */}
        <div className="bg-[#1f2235]/90 border border-white/15 rounded-3xl shadow-2xl p-4 h-[600px] flex flex-col backdrop-blur">
          <h2 className="font-semibold text-2xl mb-2">Your Conversations</h2>
          {conversations.length === 0 ? (
            <p className="text-sm text-gray-300">
              No conversations yet. Start one from your matches.
            </p>
          ) : (
            <ul className="space-y-3 text-sm overflow-y-auto pr-2 flex-1">
              {conversations.map((c) => {
                const fullName = getNameFromEmail(c.otherEmail, users);
                const initial = fullName.charAt(0).toUpperCase();

                return (
                  <li key={c.otherEmail}>
                    <Link
                      href={`/messages?with=${encodeURIComponent(
                        c.otherEmail
                      )}`}
                      className="flex items-center justify-between bg-black/40 border border-white/10 rounded-2xl px-3 py-2 hover:bg-black/60 transition"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-[#c1cffb] flex items-center justify-center text-black font-bold text-lg">
                          {initial}
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-base text-[#c1cffb]">
                            {fullName}
                          </p>
                        </div>
                      </div>

                      {c.unreadCount > 0 && (
                        <span className="text-xs font-semibold bg-[#c1cffb] text-black px-2 py-1 rounded-full">
                          {c.unreadCount} new
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* ROW 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pb-6">
        <div className="bg-[#1f2235]/90 border border-white/15 rounded-3xl shadow-2xl p-4 flex flex-col items-center justify-center text-center h-40 backdrop-blur">
          <h3 className="font-semibold text-2xl mb-2">Study Resources</h3>
          <ul className="text-base text-gray-200 space-y-2">
            <li>
              <a
                href="https://leetcode.com/problemset/"
                className="hover:text-[#c1cffb] transition"
              >
                LeetCode
              </a>
            </li>
            <li>
              <a
                href="https://quizlet.com"
                target="_blank"
                className="hover:text-[#c1cffb] transition"
              >
                Quizlet
              </a>
            </li>
            <li>Your Notes Folder</li>
          </ul>
        </div>

        <div className="bg-[#1f2235]/90 p-4 rounded-xl shadow border border-white/50 flex flex-col text-center h-auto">
      <h3 className="font-semibold text-2xl mb-3">Weekly Study Goals</h3>

      <div className="space-y-2 mb-4">
        {goals.map((goalItem, index) => (
        <div
          key={index}
          className="flex items-center justify-between bg-[#2a2d3e] px-3 py-2 rounded-lg"
        >
        <label className="flex items-center gap-2 text-left w-full">
          <input
            type="checkbox"
            checked={goalItem.completed}
            onChange={() => toggleGoal(index)}
            className="h-5 w-5 rounded border-gray-400"
          />
          <span className={`${goalItem.completed ? "line-through text-gray-400" : ""}`}>
            {goalItem.text}
          </span>
        </label>

        <button
          onClick={() => removeGoal(index)}
          className="text-red-400 hover:text-red-300 ml-3"
        >
          ×
        </button>
      </div>
    ))}
  </div>

    {/* Add New Goal */}
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Add new study goal..."
        className="w-full bg-[#2a2d3e] text-white px-3 py-2 rounded-lg"
        value={newGoal}
        onChange={(e) => setNewGoal(e.target.value)}
      />

      <button
        onClick={addGoal}
        className="bg-[#c1cffb] text-black px-4 py-2 rounded-lg font-medium hover:bg-[#b6c4f5]"
      >
        Add
      </button>
    </div>
  </div>

        <div className="bg-[#1f2235]/90 border border-white/15 rounded-3xl shadow-2xl p-4 flex flex-col items-center justify-center text-center h-40 backdrop-blur">
          <h3 className="font-semibold text-2xl mb-2">Study Playlist</h3>
          <p className="text-base text-gray-200 mb-3">
            LoFi Beats for Studying
          </p>
          <a
            href="https://open.spotify.com/playlist/5faYtM27gyalez1RWtaFB6"
            className="bg-[#c1cffb] px-4 py-2 rounded-lg text-base text-black inline-block hover:bg-[#b6c4f5] shadow transition"
          >
            Listen Now
          </a>
        </div>
      </div>
    </div>
  );
}
