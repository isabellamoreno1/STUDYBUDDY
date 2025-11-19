"use client";
import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

// Message Interface
interface Message {
  sender: string;
  recipient: string;
  message: string;
  timestamp: string;
}

// User interface
interface User {
  firstName: string;
  lastName: string;
  email: string;
}

export default function MessageBoard() {
  const searchParams = useSearchParams();
  const searchRecipient = searchParams.get("with"); // Read the recipient's email from the URL query

  const [messages, setMessages] = useState<Message[]>([]); // Creates the message array, and setMessage is used to update it
  const [users, setUsers] = useState<User[]>([]); // Stores all users
  const [text, setText] = useState(""); // Stores what the user is typing
  const [userEmail, setUserEmail] = useState(""); // Stores the logged-in user email
  const [recipientEmail, setRecipientEmail] = useState(searchRecipient); // Stores the recipient's email
  const messagesEndRef = useRef<HTMLDivElement>(null); // used to scroll messages to the bottom

  // getting the name of the recipient to show on screen, instead of their email
  const getName = (email: string) => {
    const user = users.find((u) => u.email === email);
    return user ? `${user.firstName} ${user.lastName}` : email; // if we can't show name we show email
  };

  // Load logged-in user and recipient from local storage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      if (parsed.email) {
        setUserEmail(parsed.email);
      }
    }

    const storedRecipient = localStorage.getItem("recipientEmail");
    if(storedRecipient) setRecipientEmail(storedRecipient);
    
    if (searchRecipient) setRecipientEmail(searchRecipient);
  }, []);

  // Load all users so we can match the email to a name
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("http://127.0.0.1:5000/users");
        const data: User[] = await res.json();
        setUsers(data);
      }catch(err) {
        console.error("Failed to fetch users:", err);
      }
    }
    fetchUsers();
  }, []);
  
  // Load the messsages the user has, auto-refresh every 2s
  useEffect(function() {
    if(!recipientEmail) return;
    getMessages();
    const interval = setInterval(getMessages, 2000);
    return () => clearInterval(interval);
  }, [recipientEmail, userEmail]);

  // Scroll to the bottom
  // const scrollToBottom = () => {
  //   messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // };

  // Runs when the user clicks send
  const sendMessage = async () => {
    if (!text.trim() || !userEmail || !recipientEmail) return; // If there is no input it stops

    const newMessage = { 
      sender: userEmail, 
      recipient: recipientEmail, 
      message: text.trim(), 
      timestamp: new Date().toISOString()
    };

    // Adds message to UI
    setMessages((prev) => [...prev, newMessage]);
    setText("");
    //scrollToBottom();

    try{
      const res = await fetch("http://127.0.0.1:5000/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMessage),
      });
      if (!res.ok) {
        console.error("Failed to send message");
      }
    } catch(err){
      console.error(err);
    }
  };

  // Gets the messages from backend and saves it
  const getMessages = async () => {
    if(!recipientEmail || !userEmail) return;
    try {
      const res = await fetch("http://127.0.0.1:5000/messages");
      if (!res.ok) return;

      const data: Message[] = await res.json();

      // Only shows messsages between the logged-in user and the recipient
      const convo = data.filter(
        (m) =>
          (m.sender === userEmail && m.recipient === recipientEmail) ||
          (m.sender === recipientEmail && m.recipient === userEmail)
      );

      setMessages(convo); // Update the messages history in case a new message came in
      scrollToBottom(); // Auto scroll

    }catch (err) {
      console.error("Failed to fetch messages:", err);
    }
  };


    if (!recipientEmail) {
      return (
        <div className="min-h-screen bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] text-[#C1CFFB] flex flex-col items-center justify-center p-6">
          <div className="bg-[#1f2235]/90 p-6 rounded-xl shadow border border-white/50 text-center">
            <h1 className="text-2xl font-bold mb-2">No conversation selected</h1>
            <p>Select a user from your matches to start chatting.</p>
          </div>
        </div>
      );
    }
  
    return (
      // Change to h-screen and make it a flex column container
      <div className="h-screen flex flex-col mesh-bg text-[#C1CFFB] p-4"> 
        
        {/* Header - Stays at the top */}
        <div className="flex-shrink-0 bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] py-4 shadow-md text-center rounded-xl mb-4">
          {/* it will show the name by calling getName and if that does not work it will show the email */}
          <h1 className="text-3xl font-bold text-black">Conversation with {users.length ? getName(recipientEmail) : recipientEmail}</h1>
        </div>
  
        {/* Messages Area - Takes up all available space and is scrollable */}
        <div className="flex-1 overflow-y-auto space-y-3 bg-[#1f2235]/90 rounded-xl shadow border border-white/50 p-4 mb-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              // Use flex to align messages to the end of their container (for right alignment)
              className={`flex ${msg.sender === userEmail ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`p-2 rounded-xl w-64 ${
                  msg.sender === userEmail ? "bg-[#C1CFFB] text-black" : "bg-[#1f2235]/70 text-[#C1CFFB]"
                }`}
              >
                {/*Message Bubbles*/}
                <span className="text-xs font-semibold">
                  {msg.sender === userEmail ? "You" : getName(msg.sender)}
                </span>
                <p>{msg.message}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
  
        {/* Input - Stays fixed at the bottom, using flex-shrink-0 prevents it from shrinking */}
        <div className="flex-shrink-0 flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-3 py-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#C1CFFB] bg-white" // white for better visibility
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-[#C1CFFB] text-black rounded-xl hover:bg-[#b3a0ff] font-medium"
          >
            Send
          </button>
        </div>
      </div>
    );
<<<<<<< HEAD
  }
=======
  }

  return (
  <div className ="min-h-screen mesh-bg text-[#C1CFFB] grid items-center justify-center">
    {/*  chat container */}
    <div className="flex flex-col w-full max-w-3xl h-[90vh]">
      {/* Header of Conversation */}
    <div className="sticky top-0 z-10">
      <div className= "bg-gradient-to-r from-[#c1cffb] to-[#b3a0ff] py-4 mb-4 shadow-md backdrop-blur-md rounded-xl shadow-lg text-center">
        {/* it will show the name by calling getName and if that does not work it will show the email */}
        <h1 className="text-2xl md:text-3xl font-bold text-white">Conversation with {users.length ? getName(recipientEmail) : recipientEmail}</h1>
      </div>
    </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#1f2235]/90 rounded-xl shadow border border-white/50 mb-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 rounded-lg max-w-xs ${
              msg.sender === userEmail ? "bg-[#C1CFFB] self-end text-black" : "bg-[#1f2235]/70 self-start text-[#C1CFFB]"
            }`}
          >
            {/*Message Bubbles*/}
            <span className="text-xs font-semibold">
              {msg.sender === userEmail ? "You" : getName(msg.sender)}
            </span>
            <p>{msg.message}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="shrink-0 flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#C1CFFB] bg-[#1f2235]/80"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-[#C1CFFB] text-black rounded-xl hover:bg-[#b3a0ff] font-medium"
        >
          Send
        </button>
        </div>
      </div>
    </div>
  );
}
>>>>>>> 3793d1f (Improving frontend)
