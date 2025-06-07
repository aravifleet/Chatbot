import React from 'react';
import Chatbot from './components/ChatBot';

const App: React.FC = () => {
  return (
    <div style={{ backgroundColor: '#0d1117', minHeight: '100vh', padding: '2rem' }}>
      <Chatbot />
    </div>
  );
};

export default App;
