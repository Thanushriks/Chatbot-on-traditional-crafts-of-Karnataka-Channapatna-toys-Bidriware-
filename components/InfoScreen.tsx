
import React from 'react';
import { ChatbotIcon } from '../constants';

interface InfoScreenProps {
  onChatbotClick: () => void;
}

const CraftCard: React.FC<{
  imgSrc: string;
  title: string;
  description: string;
  borderColor: string;
}> = ({ imgSrc, title, description, borderColor }) => (
  <div className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border-t-8 ${borderColor} transition-transform duration-300 hover:scale-105 hover:shadow-2xl`}>
    <img className="w-full h-56 object-cover" src={imgSrc} alt={title} />
    <div className="p-6">
      <h2 className="text-2xl font-bold text-stone-800 mb-3">{title}</h2>
      <p className="text-stone-600 text-lg leading-relaxed">{description}</p>
    </div>
  </div>
);

const InfoScreen: React.FC<InfoScreenProps> = ({ onChatbotClick }) => {
  return (
    <div className="min-h-screen bg-amber-50 text-stone-800 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-red-600 tracking-wide">ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಕರಕುಶಲಗಳು</h1>
          <p className="mt-4 text-xl text-stone-700">ನಮ್ಮ ರಾಜ್ಯದ ಶ್ರೀಮಂತ ಪರಂಪರೆಯ ಒಂದು ನೋಟ</p>
        </header>

        <main className="grid md:grid-cols-2 gap-10">
          <CraftCard
            imgSrc="https://picsum.photos/seed/channapatna/600/400"
            title="ಚನ್ನಪಟ್ಟಣದ ಬೊಂಬೆಗಳು"
            borderColor="border-yellow-500"
            description="ಚನ್ನಪಟ್ಟಣದ ಬೊಂಬೆಗಳು ಕರ್ನಾಟಕದ ರಾಮನಗರ ಜಿಲ್ಲೆಯ ಚನ್ನಪಟ್ಟಣದಲ್ಲಿ ತಯಾರಿಸಲಾದ ಒಂದು ರೀತಿಯ ಮರದ ಆಟಿಕೆಗಳಾಗಿವೆ. ಈ ಸಾಂಪ್ರದಾಯಿಕ ಕರಕುಶಲವನ್ನು ಕರ್ನಾಟಕ ಸರ್ಕಾರವು ರಕ್ಷಿಸಿದೆ. ಈ ಆಟಿಕೆಗಳ ಜನಪ್ರಿಯತೆಯ ಪರಿಣಾಮವಾಗಿ, ಚನ್ನಪಟ್ಟಣವನ್ನು 'ಗೊಂಬೆಗಳ ಊರು' ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ. ಇವುಗಳನ್ನು ಅರೇಬಿಯಾ ಟಿಂಕ್ಟೋರಿಯಾ ಮರದಿಂದ ತಯಾರಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ನೈಸರ್ಗಿಕ ಬಣ್ಣಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ."
          />
          <CraftCard
            imgSrc="https://picsum.photos/seed/bidriware/600/400"
            title="ಬಿದರಿವೇರ್"
            borderColor="border-gray-700"
            description="ಬಿದರಿವೇರ್ ಕರ್ನಾಟಕದ ಬೀದರ್‌ನಲ್ಲಿ ಹುಟ್ಟಿಕೊಂಡ ಒಂದು ಲೋಹದ ಕರಕುಶಲವಾಗಿದೆ. ಇದನ್ನು 14ನೇ ಶತಮಾನದಲ್ಲಿ ಬಹಮನಿ ಸುಲ್ತಾನರ ಆಳ್ವಿಕೆಯಲ್ಲಿ ಅಭಿವೃದ್ಧಿಪಡಿಸಲಾಯಿತು. ಈ ಕರಕುಶಲವು ಸತು, ತಾಮ್ರದ ಮಿಶ್ರಲೋಹದ ಮೇಲೆ ಶುದ್ಧ ಬೆಳ್ಳಿಯ ತಂತುಗಳನ್ನು ಕೆತ್ತಿ ತಯಾರಿಸಲಾಗುತ್ತದೆ. ಕಪ್ಪು ಬಣ್ಣ ಮತ್ತು ಬೆಳ್ಳಿಯ ವಿನ್ಯಾಸ ಇದರ ಪ್ರಮುಖ ಆಕರ್ಷಣೆಯಾಗಿದೆ."
          />
        </main>
      </div>

      <button
        onClick={onChatbotClick}
        className="fixed bottom-8 right-8 bg-red-600 text-white p-4 rounded-full shadow-2xl hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-400 transform transition-all duration-300 hover:scale-110 animate-bounce"
        aria-label="ಚಾಟ್‌ಬಾಟ್ ತೆರೆಯಿರಿ"
      >
        <ChatbotIcon className="w-8 h-8" />
      </button>
    </div>
  );
};

export default InfoScreen;
