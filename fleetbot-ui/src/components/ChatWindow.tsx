// src/components/ChatWindow.tsx
import React, { useState } from 'react';
import axios from 'axios';

const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const [userInput, setUserInput] = useState('');

  const handleSend = async () => {
    if (!userInput.trim()) return;

    const newMessages = [...messages, `You: ${userInput}`];
    setMessages(newMessages);
    setUserInput('');

    try {
      const response = await axios.post('http://localhost:5000/message', {
        message: userInput,
      });

      const botReply = response.data?.reply || 'No response from bot.';
      setMessages([...newMessages, `Fleetbot: ${botReply}`]);
    } catch (error) {
      setMessages([...newMessages, 'Fleetbot: ❌ Error contacting server.']);
      console.error('API Error:', error);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.messageArea}>
        {messages.map((msg, idx) => (
          <div key={idx} style={msg.startsWith('You') ? styles.userMsg : styles.botMsg}>
            {msg}
          </div>
        ))}
      </div>
      <div style={styles.inputArea}>
        <input
          type="text"
          placeholder="Type your message..."
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          style={styles.input}
        />
        <button onClick={handleSend} style={styles.sendBtn}>Send</button>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: {
    display: 'flex',
    flexDirection: 'column',
    height: '400px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    overflow: 'hidden',
  },
  messageArea: {
    flex: 1,
    padding: '10px',
    overflowY: 'auto',
    backgroundColor: '#fafafa',
  },
  userMsg: {
    textAlign: 'right',
    color: '#1a73e8',
    marginBottom: '8px',
  },
  botMsg: {
    textAlign: 'left',
    color: '#444',
    marginBottom: '8px',
  },
  inputArea: {
    display: 'flex',
    borderTop: '1px solid #ccc',
    padding: '10px',
  },
  input: {
    flex: 1,
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    marginRight: '8px',
  },
  sendBtn: {
    padding: '8px 16px',
    backgroundColor: '#1a73e8',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default ChatWindow;
