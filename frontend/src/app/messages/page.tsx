"use client";
import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

export default function MessageBoard() {
  const searchParams = useSearchParams();
  const recipientEmail = searchParams.get("with");
    
  interface Message {
    sender: string;
    recipient: string;
    message: string;
    timestamp: string;
  }

  // Creates the message array, and setMessage is used to update it
  const [messages, setMessages] = useState<Message[]>([]); 
  const [text, setText] = useState(""); // Stores what the user is typing
  const [userEmail, setUserEmail] = useState(""); // Stores the logged-in user email
  const messagesEndRef = useRef<HTMLDivElement>(null);

  //const [recipient, setRecipient] = useState(""); // who you want to message

  // When sending a message
  //const newMessage = { email, to: recipient, message: text };


  useEffect(function() {
    var storedEmail = localStorage.getItem("userEmail"); //Reads user email from local storage
    if (storedEmail) setUserEmail(storedEmail); // If we find the email we store it
    }, []);

  useEffect(function() {
    if(!recipientEmail) return;
    getMessages(); // This loads the messsages the user has
    const interval = setInterval(getMessages, 2000); // auto-refresh every 2s
    return () => clearInterval(interval);
  }, [recipientEmail, userEmail]);
    

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Runs when the user clicks send
  const sendMessage = async () => {
    if (!text.trim() || !userEmail || !recipientEmail) return; // If there is no input it stops

    const urlParams = new URLSearchParams(window.location.search);
    const recipient = urlParams.get("with");

    setMessages((prev) => [...prev, newMessage]);
    setText("");
    scrollToBottom();

    var newMessage = { 
      sender: userEmail, 
      recipient: recipientEmail, 
      message: text.trim(), 
      timestamp: new Date().toISOString()
    };

    //setMessages(messages.concat([newMessage])); // adds message to list (UI)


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

    /*
    // Send message to backend as JSON
    fetch("http://127.0.0.1:5000/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMessage)
    }).then(res => res.json())
      .then(savedMessage => {
        setMessages(messages.concat([savedMessage]));
        setText(""); //Clears the input
        scrollToBottom();
    })
    .catch(err => console.error(err));
  }
    */

  // Gets the messages from backend and saves it
  const getMessages = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/messages");
      if (!res.ok) return;

      const data: Message[] = await res.json();
      const convo = data.filter(
        (m) =>
          (m.sender === userEmail && m.recipient === recipientEmail) ||
          (m.sender === recipientEmail && m.recipient === userEmail)
      );
      setMessages(convo);
      scrollToBottom();
    } catch (err) {
      console.error("Failed to fetch messages:", err);
    }
  };

  if (!recipientEmail) {
    return (
      <div className="flex flex-col h-screen p-4 bg-gray-900 text-white">
        <h1 className="text-2xl font-bold mb-4">No conversation selected</h1>
        <p>Select a user from your matches to start chatting.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen p-4 bg-gray-900 text-white">
      <h1 className="text-2xl font-bold mb-4">Conversation with {recipientEmail}</h1>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2 bg-gray-800 rounded-lg">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 rounded-lg max-w-xs ${
              msg.sender === userEmail ? "bg-blue-500 self-end text-white" : "bg-gray-700 self-start text-white"
            }`}
          >
            <span className="text-xs font-semibold">
              {msg.sender === userEmail ? "You" : msg.sender}
            </span>
            <p>{msg.message}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 rounded-lg text-white bg-gray-700 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600"
        >
          Send
        </button>
      </div>
    </div>
  );
}
  /*
    const urlParams = new URLSearchParams(window.location.search);
    const recipient = urlParams.get("with");
    if (!recipient) return;

    fetch("http://127.0.0.1:5000/messages")
      .then(function(res) { return res.json(); })
      .then(function(data: Message[]) {
        const convo = data.filter(
          (m) =>
            (m.sender === userEmail && m.recipient === recipientEmail) ||
            (m.sender === recipientEmail && m.recipient === userEmail)
        );
        setMessages(convo);
        scrollToBottom();
      });
      
  }


  return (
    <div className="flex flex-col h-screen p-4 bg-gray-900 text-white">
      <h1 className="text-2xl font-bold mb-4">Conversation with {recipientEmail}</h1>
      <div className="flex-1 overflow-y-auto p-2 space-y-2 bg-gray-800 rounded-lg">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 rounded-lg max-w-xs ${
              msg.sender === userEmail ? "bg-blue-500 self-end" : "bg-gray-700 self-start"
            }`}
          >
            <span className="text-sm">{msg.sender === userEmail ? "You" : msg.sender}</span>
            <p>{msg.message}</p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Type your message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600"
        >
          Send
        </button>
      </div>
    </div>
  );
}
  /*
  return (
    <div style={{ padding: "20px" }}>
      <h1>Chat with {recipientEmail}</h1>
      <ul>
        {messages.map(function(msg, i) { //list of the messages
          return <li key={i}>{msg.sender}: {msg.message}</li>;
        })}
      </ul>
      <input
        type="text"
        value={text}
        onChange={function(e) { setText(e.target.value); }} 
        placeholder="Type your message..."
      />
      <button 
        onClick={sendMessage}> 
            Send
        </button>
    </div>
  );
}
  */
