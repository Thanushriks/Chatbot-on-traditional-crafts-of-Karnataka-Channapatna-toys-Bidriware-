
import React, { useState } from 'react';
import InfoScreen from './components/InfoScreen';
import ChatbotScreen from './components/ChatbotScreen';

type Screen = 'info' | 'chatbot';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('info');

  const showChatbot = () => setScreen('chatbot');
  const showInfo = () => setScreen('info');

  return (
    <div className="min-h-screen bg-amber-50">
      {screen === 'info' && <InfoScreen onChatbotClick={showChatbot} />}
      {screen === 'chatbot' && <ChatbotScreen onBackClick={showInfo} />}
    </div>
  );
};

export default App;
