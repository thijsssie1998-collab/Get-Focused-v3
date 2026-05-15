import { useEffect, useState } from 'react';

interface ProgressBarProps {
  compact?: boolean;
}

export default function ProgressBar({ compact = false }: ProgressBarProps) {
  const [completed, setCompleted] = useState(0);
  const total = 10;

  useEffect(() => {
    const stored = localStorage.getItem('focusSessions');
    if (stored) {
      setCompleted(parseInt(stored, 10));
    }
  }, []);

  const percentage = (completed / total) * 100;

  if (compact) {
    return (
      <div className="w-full space-y-2">
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#7C3AED] to-[#6366F1] rounded-full transition-all duration-1000"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <div className="flex justify-between items-baseline">
          <p className="text-white/80 text-sm">{completed} / {total}</p>
          <p className="text-white/40 text-xs">deze week</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4 px-4">
      <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#7C3AED] to-[#6366F1] rounded-full transition-all duration-1000"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>

      <div className="flex justify-between items-baseline">
        <p className="text-white text-2xl">{completed} / {total}</p>
        <p className="text-white/60 text-sm">focussessies</p>
      </div>
    </div>
  );
}
