import { Screen } from '../App';

interface StartFocusScreenProps {
  onNavigate: (screen: Screen) => void;
}

export default function StartFocusScreen({ onNavigate }: StartFocusScreenProps) {
  return (
    <div className="size-full flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-10">
        <div className="text-center space-y-6">
          <h1 className="text-white text-3xl px-4">
            Klaar voor een focusblok?
          </h1>

          <div className="space-y-3 px-4">
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <p className="text-white/60 text-xs mb-1">Focus</p>
              <p className="text-white text-xl">20 minuten</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <p className="text-white/60 text-xs mb-1">Reset</p>
              <p className="text-white text-xl">5 minuten</p>
            </div>
          </div>

          <p className="text-white/40 text-sm px-8">
            Je hoeft alleen te beginnen.
          </p>
        </div>

        <button
          onClick={() => onNavigate('focusMode')}
          className="w-full py-5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white text-lg active:scale-95 transition-all duration-300"
        >
          START FOCUS
        </button>
      </div>
    </div>
  );
}
