import { Bell } from 'lucide-react';

interface NotificationScreenProps {
  onNavigate: () => void;
}

export default function NotificationScreen({ onNavigate }: NotificationScreenProps) {
  const notifications = [
    "Time to get focused?",
    "25 minutes. More nothing.",
    "You only have to begin."
  ];

  return (
    <div className="size-full flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-4">
        <div className="text-center mb-8">
          <p className="text-white/60 text-xs mb-2">Mobile Notification Mockup</p>
        </div>

        {notifications.map((text, index) => (
          <div
            key={index}
            className="bg-[#1E293B]/80 backdrop-blur-xl rounded-3xl p-4 shadow-2xl border border-white/5"
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6366F1] flex items-center justify-center flex-shrink-0">
                <Bell className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white/90 text-xs mb-1">Get Focused</div>
                <div className="text-white text-sm">{text}</div>
              </div>
              <div className="text-white/40 text-xs flex-shrink-0">now</div>
            </div>
          </div>
        ))}

        <button
          onClick={onNavigate}
          className="w-full mt-6 px-6 py-3 rounded-2xl bg-white/5 text-white/60 active:bg-white/10 transition-all text-sm"
        >
          Tap to open app
        </button>
      </div>
    </div>
  );
}
