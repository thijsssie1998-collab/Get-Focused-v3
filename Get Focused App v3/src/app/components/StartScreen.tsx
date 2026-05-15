import { BookOpen, Brain, FileText, Sparkles, Settings } from 'lucide-react';
import { Screen } from '../App';
import ProgressBar from './ProgressBar';

interface StartScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function StartScreen({ onNavigate }: StartScreenProps) {
  const tasks = [
    { icon: BookOpen, label: 'Huiswerk', color: 'from-[#7C3AED] to-[#6366F1]' },
    { icon: Brain, label: 'Leren', color: 'from-[#6366F1] to-[#7C3AED]' },
    { icon: FileText, label: 'Verslag', color: 'from-[#7C3AED] to-[#8B5CF6]' },
    { icon: Sparkles, label: 'Zelf kiezen', color: 'from-[#8B5CF6] to-[#7C3AED]' },
  ];

  return (
    <div className="size-full flex flex-col items-center justify-between p-6 py-12 safe-area-inset">
      <div className="text-center pt-4 w-full max-w-sm relative">
        <button
          onClick={() => onNavigate('appSetup')}
          className="absolute top-0 right-4 w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all"
        >
          <Settings className="w-4 h-4 text-white/60" />
        </button>
        <p className="text-white/40 text-xs tracking-wide mb-6">Get Focused</p>
        <div className="px-4">
          <ProgressBar compact />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full">
        <h1 className="text-white text-3xl mb-8 text-center px-4">
          Waar ga je aan werken?
        </h1>

        <div className="grid grid-cols-2 gap-3 w-full max-w-sm px-4">
          {tasks.map((task, index) => (
            <button
              key={index}
              onClick={() => onNavigate('startFocus')}
              className="group relative bg-white/5 backdrop-blur-sm rounded-3xl p-6 hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-white/20 active:scale-95"
            >
              <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${task.color} flex items-center justify-center mb-3 mx-auto`}>
                <task.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-white text-base text-center">{task.label}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="text-center pb-4">
        <p className="text-white/30 text-xs">
          Binnen 5 seconden in focusmodus.
        </p>
      </div>
    </div>
  );
}
