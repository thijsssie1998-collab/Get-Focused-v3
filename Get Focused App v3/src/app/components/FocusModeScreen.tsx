import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { Screen } from '../App';
import { appBlockingService } from '../../services/AppBlockingService';

interface FocusModeScreenProps {
  onNavigate: (screen: Screen) => void;
  onShowQuit: () => void;
}

export default function FocusModeScreen({ onNavigate, onShowQuit }: FocusModeScreenProps) {
  const [timeLeft, setTimeLeft] = useState(20 * 60);
  const [completedSteps, setCompletedSteps] = useState<boolean[]>([false, false, false]);

  const guidanceTexts = [
    "Pak je spullen.",
    "Check wat je moet doen.",
    "Start met je eerste taak."
  ];

  useEffect(() => {
    // Start blocking apps when focus mode starts
    appBlockingService.startBlocking().catch(err => {
      console.error('Failed to start app blocking:', err);
    });

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      // Stop blocking when component unmounts (user exits focus mode)
      appBlockingService.stopBlocking();
    };
  }, []);

  useEffect(() => {
    if (timeLeft === 0) {
      // Don't stop blocking yet - will continue through reset mode
      onNavigate('resetMode');
    }
  }, [timeLeft, onNavigate]);

  const toggleStep = (index: number) => {
    setCompletedSteps(prev => {
      const newSteps = [...prev];
      newSteps[index] = !newSteps[index];
      return newSteps;
    });
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="size-full relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#111827]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative size-full flex flex-col items-center justify-between p-6 py-12">
        <div className="text-center space-y-8 flex-1 flex flex-col items-center justify-center max-w-sm w-full">
          <div className="text-white text-6xl font-light tracking-wider">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>

          <div className="space-y-3 w-full px-4">
            {guidanceTexts.map((text, index) => (
              <div
                key={index}
                className={`bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 transition-all duration-300 flex items-center justify-between gap-3 ${
                  completedSteps[index]
                    ? 'opacity-50'
                    : 'opacity-100'
                }`}
              >
                <p className={`text-white text-base flex-1 ${completedSteps[index] ? 'line-through' : ''}`}>
                  {text}
                </p>
                <button
                  onClick={() => toggleStep(index)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
                    completedSteps[index]
                      ? 'bg-gradient-to-r from-[#7C3AED] to-[#6366F1]'
                      : 'bg-white/10 border border-white/20'
                  }`}
                >
                  {completedSteps[index] && (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onShowQuit}
          className="px-6 py-3 rounded-full bg-white/5 text-white/40 active:bg-white/10 transition-all border border-white/10 text-sm"
        >
          Stop focus
        </button>
      </div>
    </div>
  );
}
