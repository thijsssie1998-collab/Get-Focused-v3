import { useState, useEffect } from 'react';
import { Screen } from '../App';
import ProgressBar from './ProgressBar';

interface MomentumScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function MomentumScreen({ onNavigate }: MomentumScreenProps) {
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('focusSessions');
    if (stored) {
      setCompleted(parseInt(stored, 10));
    }
  }, []);

  const motivationalTexts = [
    "Je bent begonnen.",
    "Je focus groeit.",
    `${completed} focussessies deze week.`
  ];

  return (
    <div className="size-full flex flex-col items-center justify-between p-6 py-12">
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm space-y-8">
        <ProgressBar />

        <div className="space-y-4 w-full px-4">
          {motivationalTexts.map((text, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-white/5 to-white/0 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
            >
              <p className="text-white/80 text-base text-center">{text}</p>
            </div>
          ))}
        </div>

        <div className="text-center space-y-2">
          <p className="text-white/40 text-xs">Deze week</p>
          <div className="flex justify-center gap-2">
            {[...Array(7)].map((_, i) => (
              <div
                key={i}
                className={`w-1.5 h-1.5 rounded-full ${
                  i < Math.min(completed, 7)
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#6366F1]'
                    : 'bg-white/20'
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => onNavigate('start')}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white text-base active:scale-95 transition-all"
      >
        Nieuwe sessie
      </button>
    </div>
  );
}
