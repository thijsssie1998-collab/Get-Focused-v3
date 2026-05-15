interface QuitMomentScreenProps {
  onContinue: () => void;
  onStop: () => void;
}

export default function QuitMomentScreen({ onContinue, onStop }: QuitMomentScreenProps) {
  const messages = [
    "Nog 3 minuten?",
    "Je bent al begonnen.",
    "Maak alleen deze opdracht af."
  ];

  const selectedMessage = messages[Math.floor(Math.random() * messages.length)];

  return (
    <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-6 z-50">
      <div className="bg-gradient-to-b from-[#1E293B] to-[#0F172A] rounded-3xl p-6 max-w-sm w-full border border-white/10 shadow-2xl">
        <div className="text-center space-y-6">
          <p className="text-white text-xl">
            {selectedMessage}
          </p>

          <div className="space-y-3">
            <button
              onClick={onContinue}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white text-base active:scale-95 transition-all"
            >
              Doorgaan
            </button>

            <button
              onClick={onStop}
              className="w-full py-4 rounded-2xl bg-white/5 text-white/60 text-base active:bg-white/10 transition-all border border-white/10"
            >
              Stoppen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
