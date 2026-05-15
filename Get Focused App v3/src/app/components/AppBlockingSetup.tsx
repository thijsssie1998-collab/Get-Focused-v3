import { useState, useEffect } from 'react';
import { Check, Lock, Smartphone, X } from 'lucide-react';
import { appBlockingService, COMMON_DISTRACTION_APPS, BlockedApp } from '../../services/AppBlockingService';

interface AppBlockingSetupProps {
  onComplete: () => void;
  onSkip?: () => void;
  isSettings?: boolean;
}

export default function AppBlockingSetup({ onComplete, onSkip, isSettings = false }: AppBlockingSetupProps) {
  const [selectedApps, setSelectedApps] = useState<Set<string>>(new Set());
  const [hasPermissions, setHasPermissions] = useState(false);
  const [installedApps, setInstalledApps] = useState<BlockedApp[]>([]);

  useEffect(() => {
    loadSetup();
  }, []);

  const loadSetup = async () => {
    // Load already blocked apps
    const blocked = appBlockingService.getBlockedApps();
    setSelectedApps(new Set(blocked));

    // Check permissions
    const perms = await appBlockingService.hasPermissions();
    setHasPermissions(perms);

    // Get installed apps
    const apps = await appBlockingService.getInstalledDistractingApps();
    setInstalledApps(apps);
  };

  const requestPermissions = async () => {
    const granted = await appBlockingService.requestPermissions();
    setHasPermissions(granted);

    if (!granted) {
      alert('App blocking vereist toegang tot schermtijd instellingen. Je kunt dit later handmatig instellen in je telefoon instellingen.');
    }
  };

  const toggleApp = (appId: string) => {
    const newSelected = new Set(selectedApps);
    if (newSelected.has(appId)) {
      newSelected.delete(appId);
    } else {
      newSelected.add(appId);
    }
    setSelectedApps(newSelected);
  };

  const handleComplete = () => {
    appBlockingService.setBlockedApps(Array.from(selectedApps));
    onComplete();
  };

  return (
    <div className="size-full flex flex-col p-6 py-12">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-sm mx-auto space-y-6">
          <div className="text-center space-y-3 relative">
            {isSettings && (
              <button
                onClick={onComplete}
                className="absolute top-0 right-0 w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all"
              >
                <X className="w-5 h-5 text-white/60" />
              </button>
            )}
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6366F1] flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-white text-2xl">
              {isSettings ? 'App blokkering' : 'Welke apps wil je blokkeren?'}
            </h1>
            <p className="text-white/60 text-sm">
              Tijdens focus sessies worden deze apps automatisch geblokkeerd.
            </p>
          </div>

          {!hasPermissions && (
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <div className="flex items-start gap-3 mb-3">
                <Smartphone className="w-5 h-5 text-[#7C3AED] flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-white text-sm mb-1">Toegang vereist</p>
                  <p className="text-white/60 text-xs">
                    Geef toegang om apps te kunnen blokkeren tijdens focus sessies.
                  </p>
                </div>
              </div>
              <button
                onClick={requestPermissions}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white text-sm"
              >
                Toegang geven
              </button>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-white/60 text-xs px-2">Selecteer apps om te blokkeren</p>
            {installedApps.map((app) => (
              <button
                key={app.id}
                onClick={() => toggleApp(app.id)}
                className={`w-full bg-white/5 rounded-2xl p-4 border transition-all flex items-center gap-3 ${
                  selectedApps.has(app.id)
                    ? 'border-[#7C3AED] bg-[#7C3AED]/10'
                    : 'border-white/10'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">{app.icon || '📱'}</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-white text-sm">{app.name}</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
                    selectedApps.has(app.id)
                      ? 'bg-gradient-to-r from-[#7C3AED] to-[#6366F1]'
                      : 'bg-white/10 border border-white/20'
                  }`}
                >
                  {selectedApps.has(app.id) && (
                    <Check className="w-3 h-3 text-white" />
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
            <p className="text-white/60 text-xs text-center">
              {selectedApps.size} {selectedApps.size === 1 ? 'app' : 'apps'} geselecteerd
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3 max-w-sm mx-auto w-full pt-4">
        <button
          onClick={handleComplete}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white text-base active:scale-95 transition-all"
        >
          {isSettings ? 'Opslaan' : selectedApps.size > 0 ? 'Opslaan en beginnen' : 'Doorgaan zonder blokkeren'}
        </button>
        {!isSettings && onSkip && (
          <button
            onClick={onSkip}
            className="w-full py-3 text-white/40 text-sm"
          >
            Later instellen
          </button>
        )}
      </div>
    </div>
  );
}
