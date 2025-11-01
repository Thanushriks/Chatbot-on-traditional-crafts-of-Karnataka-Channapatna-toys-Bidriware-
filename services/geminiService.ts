
import { GoogleGenAI, Chat, GenerateContentResponse, Modality } from '@google/genai';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
let chat: Chat;

const KANNADA_SYSTEM_PROMPT = "ನೀವು ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಕರಕುಶಲಗಳಾದ ಚನ್ನಪಟ್ಟಣದ ಬೊಂಬೆಗಳು ಮತ್ತು ಬಿದರಿವೇರ್ ಕುರಿತು ಪರಿಣಿತರು. ಬಳಕೆದಾರರ ಪ್ರಶ್ನೆಗಳಿಗೆ ಕನ್ನಡದಲ್ಲಿ ಮಾತ್ರ ಸ್ನೇಹಪರವಾಗಿ ಮತ್ತು ಮಾಹಿತಿಯುಕ್ತವಾಗಿ ಉತ್ತರಿಸಿ.";

export const initChat = () => {
    chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: KANNADA_SYSTEM_PROMPT,
        },
    });
};

export const sendMessage = async (message: string): Promise<string> => {
    if (!chat) {
        initChat();
    }
    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text;
};

export const generateSpeech = async (text: string): Promise<string | null> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: text }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Kore' }, 
                    },
                },
            },
        });

        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        return base64Audio || null;
    } catch (error) {
        console.error("Error generating speech:", error);
        return null;
    }
};

// Audio decoding utilities
export function decode(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export function encode(bytes: Uint8Array): string {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export { GoogleGenAI };
