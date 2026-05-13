// Home.jsx

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Message from "./Message";
import Sidebar from "./Sidebar";
import "./home.css";

export default function Chat() {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(false);

  const [pageContent, setPageContent] = useState("");
  const [showChatInput, setShowChatInput] = useState(true);

  // AUTO SCROLL REF
  const messagesEndRef = useRef(null);

  // LOAD USER + WELCOME MESSAGE
  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("user"));

    setUser(data?.name || "User");

    const fetchWelcome = async () => {

      try {

        const res = await axios.get(
          "http://localhost:3006/welcome"
        );

        setMessages([
          {
            sender: "bot",
            text: res.data.reply,
          },
        ]);

      } catch {

        setMessages([
          {
            sender: "bot",
            text:
              "👋 Hello! I am your Health AI Assistant.\n\nAsk me about symptoms, medicine, or health problems.",
          },
        ]);

      }

    };

    fetchWelcome();

  }, []);

  // AUTO SCROLL
  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages, loading]);

  // SEND MESSAGE
  const sendMessage = async () => {

    if (!input.trim() || loading) return;

    const userMsg = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMsg]);

    const currentInput = input;

    setInput("");

    setLoading(true);

    try {

      const res = await axios.post(
        "http://localhost:3006/chat",
        {
          message: currentInput,
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: res.data.reply,
        },
      ]);

    } catch {

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Error connecting to server",
        },
      ]);

    }

    setLoading(false);

  };

  return (

    <div className="chat-container">

      <Sidebar
        setPageContent={setPageContent}
        setShowChatInput={setShowChatInput}
        setMessages={setMessages}
      />

      <div className="chat-panel">

        {/* STATIC PAGE */}
        {!showChatInput && pageContent ? (

          <div className="static-page">
            <pre>{pageContent}</pre>
          </div>

        ) : (

          <>

            {/* MESSAGES */}
            <div className="messages">

              {messages.map((msg, i) => (

                <Message
                  key={i}
                  sender={msg.sender}
                  text={msg.text}
                />

              ))}

              {loading && (

                <div className="message bot">
                  AI is thinking...
                </div>

              )}

              {/* AUTO SCROLL TARGET */}
              <div ref={messagesEndRef}></div>

            </div>

            {/* INPUT AREA */}
            <div className="input-area">

              <input
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                placeholder="Ask anything about your health..."
                onKeyDown={(e) =>
                  e.key === "Enter" &&
                  sendMessage()
                }
              />

              <button onClick={sendMessage}>
                Send
              </button>

            </div>

          </>

        )}

      </div>

    </div>

  );
}