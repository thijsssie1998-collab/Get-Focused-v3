import { useState, useEffect } from 'react';
import { BookOpen, Brain, FileText, Sparkles } from 'lucide-react';
import NotificationScreen from './components/NotificationScreen';
import StartScreen from './components/StartScreen';
import StartFocusScreen from './components/StartFocusScreen';
import FocusModeScreen from './components/FocusModeScreen';
import QuitMomentScreen from './components/QuitMomentScreen';
import ResetModeScreen from './components/ResetModeScreen';
import MomentumScreen from './components/MomentumScreen';
import AppBlockingSetup from './components/AppBlockingSetup';

export type Screen = 'notification' | 'start' | 'startFocus' | 'focusMode' | 'quitMoment' | 'resetMode' | 'momentum' | 'appSetup';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('start');
  const [showQuitModal, setShowQuitModal] = useState(false);

  const [isSettingsMode, setIsSettingsMode] = useState(false);

  useEffect(() => {
    // Check if first time user - show app blocking setup
    const hasSeenSetup = localStorage.getItem('hasSeenAppSetup');
    if (!hasSeenSetup) {
      setCurrentScreen('appSetup');
      setIsSettingsMode(false);
    }
  }, []);

  return (
    <div className="size-full flex items-center justify-center bg-[#0a0a0a]">
      <div className="w-full h-full bg-gradient-to-b from-[#0F172A] to-[#111827] relative overflow-hidden">
        {currentScreen === 'notification' && (
          <NotificationScreen onNavigate={() => setCurrentScreen('start')} />
        )}
        {currentScreen === 'start' && (
          <StartScreen onNavigate={(screen) => {
            if (screen === 'appSetup') {
              setIsSettingsMode(true);
            }
            setCurrentScreen(screen);
          }} />
        )}
        {currentScreen === 'startFocus' && (
          <StartFocusScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === 'focusMode' && (
          <FocusModeScreen
            onNavigate={setCurrentScreen}
            onShowQuit={() => setShowQuitModal(true)}
          />
        )}
        {currentScreen === 'resetMode' && (
          <ResetModeScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === 'momentum' && (
          <MomentumScreen onNavigate={setCurrentScreen} />
        )}
        {currentScreen === 'appSetup' && (
          <AppBlockingSetup
            isSettings={isSettingsMode}
            onComplete={() => {
              localStorage.setItem('hasSeenAppSetup', 'true');
              setCurrentScreen('start');
              setIsSettingsMode(false);
            }}
            onSkip={!isSettingsMode ? () => {
              localStorage.setItem('hasSeenAppSetup', 'true');
              setCurrentScreen('start');
              setIsSettingsMode(false);
            } : undefined}
          />
        )}

        {showQuitModal && currentScreen === 'focusMode' && (
          <QuitMomentScreen
            onContinue={() => setShowQuitModal(false)}
            onStop={() => {
              setShowQuitModal(false);
              setCurrentScreen('start');
            }}
          />
        )}

      </div>
    </div>
  );
}