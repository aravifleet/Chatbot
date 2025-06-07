import React, { useState } from 'react';
import './Chatbot.css';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [username, setUsername] = useState('');

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const newMessage: Message = { text: trimmed, sender: 'user' };
    setMessages(prev => [...prev, newMessage]);
    setInput('');

    setTimeout(() => {
      handleBotResponse(trimmed);
    }, 500);
  };

  const handleBotResponse = (userText: string) => {
    const lower = userText.toLowerCase();

    if (!isRegistered) {
      if (lower === 'hi') {
        addBotMessage("👋 Hello! I’m Fleetbot. What’s your name?");
      } else if (messages.some(m => m.text.toLowerCase() === 'hi')) {
        // this assumes next input is name
        const name = userText;
        setUsername(name);
        setIsRegistered(true);
        addBotMessage(`Nice to meet you, ${name}! What would you like to do today?`);
        showOptions();
      } else {
        addBotMessage("Say 'hi' to begin.");
      }
    } else {
      addBotMessage(`Hi ${username}, how can I assist you?`);
    }
  };

  const addBotMessage = (text: string) => {
    const newBotMessage: Message = { text, sender: 'bot' };
    setMessages(prev => [...prev, newBotMessage]);
  };

  const showOptions = () => {
    addBotMessage("👉 Choose an action: Add, View, Update, Delete.");
  };

  return (
    <div className="chatbot-container">
      <h1 className="chatbot-title">🤖 Fleetbot</h1>

      <div className="chat-window">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Type here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default Chatbot;
