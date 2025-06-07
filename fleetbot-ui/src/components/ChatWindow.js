import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./ChatWindow.css";
import botAvatar from "./bot-avatar.png";
import userAvatar from "./user-avatar.png";

function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [step, setStep] = useState("welcome"); // welcome, register, login, loggedin
  const [form, setForm] = useState({});
  const [userId, setUserId] = useState("");
  const chatEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
    if (step === "welcome") {
      addBotMessage("👋 Welcome! What would you like to do?", [
        { label: "Register", value: "register" },
        { label: "Login", value: "login" },
      ]);
    }
  }, [step]);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const addBotMessage = (text, buttons = []) => {
    const newMsg = { sender: "bot", text, buttons };
    setMessages((prev) => [...prev, newMsg]);
    scrollToBottom();
  };

  const addUserMessage = (text) => {
    const newMsg = { sender: "user", text };
    setMessages((prev) => [...prev, newMsg]);
    scrollToBottom();
  };

  const handleButtonClick = (value) => {
    addUserMessage(value);

    if (value === "register") {
      setStep("register");
      addBotMessage("Please enter your username:");
    } else if (value === "login") {
      setStep("login");
      addBotMessage("Please enter your username:");
    } else if (["Add", "View", "Update", "Delete"].includes(value)) {
      handleTimesheetAction(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    addUserMessage(userInput);
    setIsTyping(true);
    const input = userInput.trim();
    setUserInput("");

    if (step === "register") {
      if (!form.username) {
        setForm({ username: input });
        addBotMessage("Enter a password:");
      } else {
        const response = await axios.post("/auth/register", {
          username: form.username,
          password: input,
        });

        if (response.data.success) {
          setUserId(response.data.user_id);
          setStep("loggedin");
          addBotMessage("✅ Registered successfully!");
          addBotMessage("What would you like to do next?", [
            { label: "Add", value: "Add" },
            { label: "View", value: "View" },
            { label: "Update", value: "Update" },
            { label: "Delete", value: "Delete" },
          ]);
        } else {
          addBotMessage("❌ Registration failed: " + response.data.message);
          setStep("welcome");
        }
      }
    } else if (step === "login") {
      if (!form.username) {
        setForm({ username: input });
        addBotMessage("Enter your password:");
      } else {
        const response = await axios.post("/auth/login", {
          username: form.username,
          password: input,
        });

        if (response.data.success) {
          setUserId(response.data.user_id);
          setStep("loggedin");
          addBotMessage(`✅ Welcome ${form.username}!`);
          addBotMessage("What would you like to do?", [
            { label: "Add", value: "Add" },
            { label: "View", value: "View" },
            { label: "Update", value: "Update" },
            { label: "Delete", value: "Delete" },
          ]);
        } else {
          addBotMessage("❌ Login failed: " + response.data.message);
          setStep("welcome");
        }
      }
    } else if (step === "Add") {
      const response = await axios.post("/api/process", {
        message: input,
        user_id: userId,
      });

      if (response.data.reply) {
        addBotMessage("✅ " + response.data.reply);
      } else {
        addBotMessage("❌ Error saving task.");
      }
      addBotMessage("Would you like to do anything else?", [
        { label: "Add", value: "Add" },
        { label: "View", value: "View" },
        { label: "Update", value: "Update" },
        { label: "Delete", value: "Delete" },
      ]);
    }

    setIsTyping(false);
  };

  const handleTimesheetAction = async (action) => {
    setStep(action);

    if (action === "View") {
      const res = await axios.get(`/view?user_id=${userId}`);
      if (res.data.length > 0) {
        res.data.forEach((entry) => {
          addBotMessage(
            `📅 ${entry.date} | 🧠 ${entry.task} | ⏱️ ${entry.hours} hrs`
          );
        });
      } else {
        addBotMessage("No timesheet entries found.");
      }
      addBotMessage("Choose next action:", [
        { label: "Add", value: "Add" },
        { label: "Update", value: "Update" },
        { label: "Delete", value: "Delete" },
      ]);
    } else if (["Add", "Update", "Delete"].includes(action)) {
      addBotMessage(
        `Please type your request. For example: "Worked on Project X for 4 hours"`
      );
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">🤖 Fleetbot</div>
      <div className="chat-body">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`message-row ${msg.sender === "user" ? "user" : "bot"}`}
          >
            <img
              src={msg.sender === "user" ? userAvatar : botAvatar}
              alt="avatar"
              className="avatar"
            />
            <div className="message-text">
              {msg.text}
              {msg.buttons && (
                <div className="button-group">
                  {msg.buttons.map((btn, i) => (
                    <button
                      key={i}
                      onClick={() => handleButtonClick(btn.value)}
                      className="msg-button"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message-row bot">
            <img src={botAvatar} alt="bot" className="avatar" />
            <div className="message-text typing">Fleetbot is typing...</div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <form onSubmit={handleSubmit} className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default ChatWindow;
