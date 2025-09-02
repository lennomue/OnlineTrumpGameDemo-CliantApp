import React, { useState, useEffect } from "react";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { io } from "socket.io-client";
// const socket = io("http://localhost:3001"); 
const socket = io("https://onlinetrumpgamedemo.onrender.com"); 


export default function App() {
  const [roomId, setRoomId] = useState("");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setChat((prev) => [...prev, msg]);
    });
  }, []);

  const joinRoom = () => {
    socket.emit("joinRoom", roomId);
  };

  const sendMessage = () => {
    socket.emit("sendMessage", { roomId, message });
    setMessage("");
  };

  return (
    <div>
      <h1>Online Trump Game (Demo)</h1>
      <input
        placeholder="Room ID"
        value={roomId}
        onChange={(e) => setRoomId(e.target.value)}
      />
      <button onClick={joinRoom}>Join Room</button>
      <div>
        <input
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
      <div>
        <h2>Chat</h2>
        {chat.map((c, i) => (
          <p key={i}>{c}</p>
        ))}
      </div>
    </div>
  );
}
