"use client";
import { useState, useEffect } from "react";

export default function MessageBoard() {
    
  interface Message {
    email: string;
    message: string;
  }

  // Creates the message array, and setMessage is used to update it
  const [messages, setMessages] = useState<Message[]>([]); 
  const [text, setText] = useState(""); // Stores what the user is typing
  const [email, setEmail] = useState(""); // Stores the logged-in user email

  useEffect(function() {
    var storedEmail = localStorage.getItem("userEmail"); //Reads user email from local storage
    if (storedEmail) {
      setEmail(storedEmail); // If we find the email we store it
    }
    getMessages(); // This loads the messsages the user has
  }, []);

  // Runs when the user clicks send
  function sendMessage() {
    if (!text) return; // If there is no input it stops
    var newMessage = { email: email, message: text };
    setMessages(messages.concat([newMessage])); // adds message to list (UI)
    setText(""); //Clears the input

    // Send message to backend as JSON
    fetch("http://127.0.0.1:5000/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newMessage)
    }).then(function() {
      getMessages();
    });
  }

  // Gets the messages from backend and saves it
  function getMessages() {
    fetch("http://127.0.0.1:5000/messages")
      .then(function(res) { return res.json(); })
      .then(function(data: Message[]) {
        setMessages(data);
      });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Message Board</h1>
      <ul>
        {messages.map(function(msg, i) { //list of the messages
          return <li key={i}>{msg.email}: {msg.message}</li>;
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
