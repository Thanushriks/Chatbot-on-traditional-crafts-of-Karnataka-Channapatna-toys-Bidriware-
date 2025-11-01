
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChatMessage, Sender } from '../types';
import { BackIcon, MicIcon, SendIcon, SoundWaveIcon, StopIcon } from '../constants';
import { initChat, sendMessage, generateSpeech, decode, decodeAudioData, encode, GoogleGenAI } from '../services/geminiService';
import type { LiveSession, LiveServerMessage, Blob as GenAIBlob } from '@google/genai';

interface ChatbotScreenProps {
  onBackClick: () => void;
}

const ChatbotScreen: React.FC<ChatbotScreenProps> = ({ onBackClick }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
  const transcriptionRef = useRef<string>('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    initChat();
    setMessages([{
      id: 'initial-bot-message',
      text: 'ನಮಸ್ಕಾರ! ನಾನು ಕರ್ನಾಟಕದ ಕರಕುಶಲಗಳ ಬಗ್ಗೆ ನಿಮ್ಮ ಸಹಾಯಕ. ಚನ್ನಪಟ್ಟಣದ ಬೊಂಬೆಗಳು ಅಥವಾ ಬಿದರಿವೇರ್ ಬಗ್ಗೆ ನೀವು ಏನು ತಿಳಿಯಲು ಬಯಸುತ್ತೀರಿ?',
      sender: Sender.Bot
    }]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (messageText: string) => {
    if (!messageText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: messageText,
      sender: Sender.User,
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const botResponseText = await sendMessage(messageText);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: Sender.Bot,
      };
      setMessages(prev => [...prev, botMessage]);
      playAudio(botResponseText);
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: "ಕ್ಷಮಿಸಿ, ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        sender: Sender.Bot
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const playAudio = async (text: string) => {
    const base64Audio = await generateSpeech(text);
    if (base64Audio) {
      if (!audioContextRef.current) {
         audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const audioContext = audioContextRef.current;
      const audioData = decode(base64Audio);
      const audioBuffer = await decodeAudioData(audioData, audioContext, 24000, 1);
      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);
      source.start();
    }
  };
  
  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
    }
    if (sessionPromiseRef.current) {
        sessionPromiseRef.current.then(session => session.close());
        sessionPromiseRef.current = null;
    }
    setIsRecording(false);
  }, []);
  
  const startRecording = async () => {
    setIsRecording(true);
    transcriptionRef.current = '';

    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        if (!process.env.API_KEY) throw new Error("API key not found");
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        sessionPromiseRef.current = ai.live.connect({
            model: 'gemini-2.5-flash-native-audio-preview-09-2025',
            callbacks: {
                onopen: () => console.log('Live session opened'),
                onmessage: (message: LiveServerMessage) => {
                    if (message.serverContent?.inputTranscription) {
                        const text = message.serverContent.inputTranscription.text;
                        transcriptionRef.current += text;
                    }
                    if(message.serverContent?.turnComplete){
                        stopRecording();
                        if(transcriptionRef.current.trim()){
                            handleSend(transcriptionRef.current);
                        }
                    }
                },
                onerror: (e: ErrorEvent) => {
                    console.error('Live session error:', e);
                    stopRecording();
                },
                onclose: (e: CloseEvent) => {
                    console.log('Live session closed');
                },
            },
            config: {
                inputAudioTranscription: {},
            }
        });

        const inputAudioContext = new AudioContext({ sampleRate: 16000 });
        const source = inputAudioContext.createMediaStreamSource(stream);
        const processor = inputAudioContext.createScriptProcessor(4096, 1, 1);
        
        processor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            const l = inputData.length;
            const int16 = new Int16Array(l);
            for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
            }
            const pcmBlob: GenAIBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
            };
            if(sessionPromiseRef.current){
                sessionPromiseRef.current.then((session) => {
                    session.sendRealtimeInput({ media: pcmBlob });
                });
            }
        };

        source.connect(processor);
        processor.connect(inputAudioContext.destination);

        mediaRecorderRef.current = new MediaRecorder(stream);
        mediaRecorderRef.current.ondataavailable = event => {
            audioChunksRef.current.push(event.data);
        };
        mediaRecorderRef.current.onstop = () => {
            stream.getTracks().forEach(track => track.stop());
            processor.disconnect();
            source.disconnect();
            inputAudioContext.close();
        };

        mediaRecorderRef.current.start();
        
    } catch (error) {
        console.error('Error starting recording:', error);
        setIsRecording(false);
    }
};


  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-amber-50">
      <header className="flex items-center p-4 bg-red-600 text-white shadow-md z-10">
        <button onClick={onBackClick} className="p-2 rounded-full hover:bg-red-700">
          <BackIcon className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold ml-4">AI ಸಹಾಯಕ</h1>
      </header>
      
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === Sender.User ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs md:max-w-md lg:max-w-2xl px-4 py-3 rounded-2xl shadow ${
              msg.sender === Sender.User
                ? 'bg-red-500 text-white rounded-br-none'
                : 'bg-white text-stone-800 rounded-bl-none'
            }`}>
              <p className="text-lg">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-xs px-4 py-3 rounded-2xl shadow bg-white text-stone-800 rounded-bl-none">
                <div className="flex items-center space-x-2">
                    <SoundWaveIcon className="w-6 h-6 text-red-500 animate-pulse" />
                    <span className="text-lg">ಟೈಪ್ ಮಾಡುತ್ತಿದೆ...</span>
                </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>
      
      <footer className="p-4 bg-white border-t border-stone-200">
        <div className="flex items-center space-x-2">
            <button 
                onClick={handleMicClick}
                className={`p-3 rounded-full transition-colors duration-200 ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-stone-200 text-stone-600 hover:bg-stone-300'}`}
            >
              {isRecording ? <StopIcon className="w-6 h-6" /> : <MicIcon className="w-6 h-6" />}
            </button>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                placeholder="ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ..."
                className="flex-1 p-3 border border-stone-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500"
                disabled={isLoading}
            />
            <button
                onClick={() => handleSend(input)}
                disabled={isLoading || !input.trim()}
                className="p-3 bg-red-600 text-white rounded-full disabled:bg-red-300 hover:bg-red-700 transition-colors duration-200"
            >
                <SendIcon className="w-6 h-6" />
            </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatbotScreen;

