import React from 'react';
import ChatWindow from './ChatWindow';
import './Chatbot.css';

const Chatbot = () => {
  return (
    <div className="chatbot-container">
      <div className="chatbot-box">
        <header className="chatbot-header">
          <img
            src="/robot-avatar.png"
            alt="Fleetbot"
            className="chatbot-avatar"
          />
          <h1 className="chatbot-title">Fleetbot</h1>
        </header>
        <ChatWindow />
      </div>
    </div>
  );
};

export default Chatbot;
