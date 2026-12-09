import { useEffect, useState } from 'react';
import { initializeDatabaseSeed } from './database/seed';
import { initAppearance } from './utils/appearance';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { HomeScreen } from './features/dashboard/HomeScreen';
import { ItineraryScreen } from './features/itinerary/ItineraryScreen';
import { BudgetScreen } from './features/budget/BudgetScreen';
import { PrayerScreen } from './features/prayer/PrayerScreen';
import { BekalScreen } from './features/checklist/BekalScreen';
import { SettingsScreen } from './features/settings/SettingsScreen';
import { PwaInstallPromptModal } from './components/pwa/PwaInstallPromptModal';

const APP_BUILD_ID = '2026.12.10-build41';

export function App() {
  const [isReady, setIsReady] = useState(false);
  const [currentTab, setCurrentTab] = useState<string>('beranda');
  const [openAddExpenseInBudget, setOpenAddExpenseInBudget] = useState(false);
  const [openPwaGuideInSettings, setOpenPwaGuideInSettings] = useState(false);

  useEffect(() => {
    initAppearance();
    // Listen for PWA install prompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      (window as any).deferredPwaPrompt = e;
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Auto-update installed PWA seamlessly when a new Service Worker activates
    const handleControllerChange = () => {
      if (sessionStorage.getItem('tjr_auto_reloaded_build') === APP_BUILD_ID) return;
      sessionStorage.setItem('tjr_auto_reloaded_build', APP_BUILD_ID);
      window.location.reload();
    };

    const checkSwUpdate = () => {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistrations().then((regs) => {
          regs.forEach((r) => r.update().catch(() => {}));
        });
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkSwUpdate();
      }
    };

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange);
      document.addEventListener('visibilitychange', handleVisibilityChange);
      checkSwUpdate();
    }

    // Auto-purge stale cache if new build version
    const lastBuild = localStorage.getItem('tjr_last_build');
    if (lastBuild && lastBuild !== APP_BUILD_ID) {
      localStorage.setItem('tjr_last_build', APP_BUILD_ID);
      if ('caches' in window) {
        caches.keys().then((keys) => {
          Promise.all(keys.map((k) => caches.delete(k))).then(() => {
            checkSwUpdate();
          });
        });
      }
    } else if (!lastBuild) {
      localStorage.setItem('tjr_last_build', APP_BUILD_ID);
    }

    async function waitForIconFont() {
      if (typeof document === 'undefined') return;
      const fonts = document.fonts;
      if (!fonts || typeof fonts.load !== 'function') {
        document.documentElement.classList.add('tjr-icons-ready');
        return;
      }
      try {
        await Promise.race([
          fonts.load('24px "Material Symbols Outlined"'),
          new Promise((resolve) => setTimeout(resolve, 1800)),
        ]);
        if (fonts.check('24px "Material Symbols Outlined"')) {
          document.documentElement.classList.add('tjr-icons-ready');
        }
      } catch {
        // Ignore font check errors
      }
    }

    async function init() {
      await Promise.all([initializeDatabaseSeed(), waitForIconFont()]);
      setIsReady(true);
    }
    init();

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
    };
  }, []);

  // Loading state - Hanya spinner bulat sederhana tanpa blok merah / logo
  if (!isReady) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div
          aria-label="Memuat"
          className="w-8 h-8 rounded-full border-[3px] border-surface-container-highest border-t-primary-container animate-spin"
        />
      </div>
    );
  }

  const handleNavigateTab = (tab: string) => {
    setOpenAddExpenseInBudget(false);
    setOpenPwaGuideInSettings(false);
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderMainContent = () => {
    switch (currentTab) {
      case 'beranda':
        return (
          <HomeScreen
            onNavigateTab={handleNavigateTab}
            onOpenAddExpense={() => {
              setOpenAddExpenseInBudget(true);
              setCurrentTab('biaya');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'itinerary':
        return <ItineraryScreen />;
      case 'biaya':
        return (
          <BudgetScreen
            initialOpenAddExpense={openAddExpenseInBudget}
            onConsumeInitialOpenAddExpense={() => setOpenAddExpenseInBudget(false)}
          />
        );
      case 'ibadah':
        return <PrayerScreen />;
      case 'bekal':
        return <BekalScreen />;
      case 'settings':
        return (
          <SettingsScreen
            initialOpenPwaGuide={openPwaGuideInSettings}
            onConsumeInitialPwaGuide={() => setOpenPwaGuideInSettings(false)}
            onDeactivated={() => {
              // Reset local data reload
              window.location.reload();
            }}
            onBack={() => handleNavigateTab('beranda')}
          />
        );
      default:
        return <HomeScreen onNavigateTab={handleNavigateTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col selection:bg-primary-fixed selection:text-primary">
      <Header
        currentTab={currentTab}
        onOpenSettings={() => handleNavigateTab(currentTab === 'settings' ? 'beranda' : 'settings')}
      />

      <main className="flex-1 w-full max-w-xl mx-auto px-3.5 sm:px-4 pt-[80px] sm:pt-[84px] pb-[76px] sm:pb-[82px] flex flex-col">
        {renderMainContent()}
      </main>

      <BottomNav currentTab={currentTab} onTabChange={handleNavigateTab} />

      {/* Optional Auto-Show PWA Install Modal (only when not yet installed) */}
      <PwaInstallPromptModal
        onOpenSettingsGuide={() => {
          setOpenPwaGuideInSettings(true);
          setCurrentTab('settings');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default App;
