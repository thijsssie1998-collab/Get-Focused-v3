import { useState, useEffect } from 'react';
import { Coffee, Move, Scan, Eye } from 'lucide-react';
import { Screen } from '../App';
import { appBlockingService } from '../../services/AppBlockingService';

interface ResetModeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function ResetModeScreen({ onNavigate }: ResetModeScreenProps) {
  const [timeLeft, setTimeLeft] = useState(5 * 60);

  const suggestions = [
    { icon: Coffee, text: 'Pak wat drinken' },
    { icon: Move, text: 'Loop even rond' },
    { icon: Scan, text: 'Stretch je schouders' },
    { icon: Eye, text: 'Kijk even weg van je scherm' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (timeLeft === 0) {
      // Increment focus sessions count
      const stored = localStorage.getItem('focusSessions');
      const current = stored ? parseInt(stored, 10) : 0;
      localStorage.setItem('focusSessions', String(current + 1));

      // Stop blocking apps after reset period completes
      appBlockingService.stopBlocking();

      onNavigate('momentum');
    }
  }, [timeLeft, onNavigate]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="size-full flex flex-col items-center justify-center p-6">
      <div className="max-w-sm w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-white text-3xl">
            Even resetten.
          </h1>

          <div className="text-white/60 text-4xl font-light">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>

        <div className="space-y-3 px-4">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7C3AED]/20 to-[#6366F1]/20 flex items-center justify-center flex-shrink-0">
                <suggestion.icon className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <p className="text-white/80 text-sm">{suggestion.text}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => onNavigate('momentum')}
          className="w-full py-4 rounded-2xl bg-white/5 text-white/60 active:bg-white/10 transition-all border border-white/10 text-sm"
        >
          Doorgaan
        </button>
      </div>
    </div>
  );
}
