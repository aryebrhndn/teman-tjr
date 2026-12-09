import React, { useEffect, useState } from 'react';
import { PwaInstallGuideSteps } from './PwaInstallGuideSteps';

const INSTALLED_KEY = 'jm_pwa_installed';
const DISMISSED_SESSION_KEY = 'jm_pwa_prompt_dismissed';

export function isPwaInstalled(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as any).standalone === true ||
    document.referrer.includes('android-app://') ||
    localStorage.getItem(INSTALLED_KEY) === 'true'
  );
}

interface PwaInstallPromptModalProps {
  onOpenSettingsGuide?: () => void;
}

export const PwaInstallPromptModal: React.FC<PwaInstallPromptModalProps> = ({
  onOpenSettingsGuide,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showManualSteps, setShowManualSteps] = useState(false);
  const [promptNotice, setPromptNotice] = useState<string | null>(null);
  const [showInstalledSuccess, setShowInstalledSuccess] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleInstalled = () => {
      localStorage.setItem(INSTALLED_KEY, 'true');
      setIsOpen(false);
      setShowManualSteps(false);
      setPromptNotice(null);
      (window as any).deferredPwaPrompt = null;
    };

    window.addEventListener('appinstalled', handleInstalled);

    // Do NOT show if already installed or already dismissed in this browser session
    if (isPwaInstalled() || sessionStorage.getItem(DISMISSED_SESSION_KEY) === '1') {
      return () => window.removeEventListener('appinstalled', handleInstalled);
    }

    // Show smoothly right after Beranda renders so user gets immediate optional install prompt
    const timer = window.setTimeout(() => {
      if (!isPwaInstalled() && sessionStorage.getItem(DISMISSED_SESSION_KEY) !== '1') {
        setIsOpen(true);
      }
    }, 350);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem(DISMISSED_SESSION_KEY, '1');
    setIsOpen(false);
    setShowManualSteps(false);
    setPromptNotice(null);
  };

  const handleDirectInstall = async () => {
    const promptEvent = (window as any).deferredPwaPrompt;
    if (promptEvent) {
      // Close custom modal first so it never stacks behind the browser's OS install confirmation
      setIsOpen(false);
      try {
        promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice && choice.outcome === 'accepted') {
          localStorage.setItem(INSTALLED_KEY, 'true');
          (window as any).deferredPwaPrompt = null;
          setShowInstalledSuccess(true);
        } else {
          sessionStorage.setItem(DISMISSED_SESSION_KEY, '1');
        }
        return;
      } catch {
        setIsOpen(true);
        setPromptNotice('Browser tidak memunculkan dialog otomatis. Ikuti panduan singkat di bawah ini:');
        setShowManualSteps(true);
        return;
      }
    }
    setPromptNotice('Pasang otomatis belum tersedia di browser ini. Silakan ikuti panduan di bawah:');
    setShowManualSteps(true);
  };

  const handleOpenSettingsGuide = () => {
    sessionStorage.setItem(DISMISSED_SESSION_KEY, '1');
    setIsOpen(false);
    setShowManualSteps(false);
    setPromptNotice(null);
    onOpenSettingsGuide?.();
  };

  if (showInstalledSuccess) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-[110] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150"
        onClick={() => setShowInstalledSuccess(false)}
      >
        <div
          className="bg-surface rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-surface-container flex flex-col items-center text-center animate-in zoom-in-95 duration-150"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-[26px] text-emerald-600">verified</span>
          </div>
          <h3 className="text-[15px] font-bold text-on-surface leading-snug">
            Aplikasi Berhasil Dipasang
          </h3>
          <p className="text-[12px] text-on-surface-variant mt-1.5 leading-relaxed">
            <strong>Jepang Mandiri</strong> kini tersedia langsung di layar utama HP Anda dan siap diakses bahkan saat offline.
          </p>
          <button
            type="button"
            onClick={() => setShowInstalledSuccess(false)}
            className="w-full mt-5 h-9.5 rounded-xl bg-primary-container text-white text-[12px] font-bold hover:brightness-105 active:scale-98 transition-all shadow-2xs cursor-pointer"
          >
            Selesai
          </button>
        </div>
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-title"
      className="fixed inset-0 z-[110] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150"
      onClick={handleDismiss}
    >
      <div
        className="bg-surface rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-surface-container flex flex-col items-center text-center animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src="/logo-jepang-mandiri.png"
          alt="Logo Jepang Mandiri"
          className="w-12 h-12 rounded-2xl object-cover border border-black/10 shadow-xs bg-[#ff9d0b] mb-3 shrink-0"
        />

        <h3 id="pwa-install-title" className="text-[15px] font-bold text-on-surface leading-snug">
          Pasang Aplikasi Jepang Mandiri
        </h3>

        <p className="mt-1.5 text-[12px] text-on-surface-variant leading-relaxed">
          Akses lebih cepat dari layar utama HP dan tetap lancar dipakai offline saat di Jepang.
        </p>

        {/* Two clear sections: Aksi Langsung & Panduan */}
        <div className="w-full mt-4 space-y-2.5 text-left">
          {/* 1. Aksi Langsung */}
          <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container flex items-center justify-between gap-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-[11.5px] font-bold text-on-surface leading-tight">Aksi Langsung</p>
              <p className="text-[10.5px] text-on-surface-variant mt-0.5 leading-snug">
                Pasang otomatis ke layar utama
              </p>
            </div>
            <button
              type="button"
              onClick={handleDirectInstall}
              className="h-8.5 px-3.5 rounded-xl bg-primary-container text-white text-[11.5px] font-bold shadow-2xs hover:brightness-105 active:scale-95 transition-all shrink-0 whitespace-nowrap cursor-pointer"
            >
              Pasang
            </button>
          </div>

          {/* 2. Panduan */}
          <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container flex items-center justify-between gap-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-[11.5px] font-bold text-on-surface leading-tight">Panduan</p>
              <p className="text-[10.5px] text-on-surface-variant mt-0.5 leading-snug">
                Cara pasang di HP / lewat Pengaturan
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPromptNotice(null);
                setShowManualSteps((prev) => !prev);
              }}
              className="h-8.5 px-3 rounded-xl bg-surface-container-lowest text-on-surface border border-outline-variant text-[11.5px] font-bold hover:bg-surface-container active:scale-95 transition-all shrink-0 whitespace-nowrap cursor-pointer"
            >
              {showManualSteps ? 'Tutup Cara' : 'Cara Pasang'}
            </button>
          </div>
        </div>

        {promptNotice && (
          <p className="w-full mt-2.5 text-[11px] font-medium text-primary text-left leading-snug">
            {promptNotice}
          </p>
        )}

        {showManualSteps && (
          <div className="w-full mt-2.5 space-y-2">
            <PwaInstallGuideSteps />
            {onOpenSettingsGuide && (
              <button
                type="button"
                onClick={handleOpenSettingsGuide}
                className="w-full h-8.5 rounded-xl bg-surface-container text-primary text-[11.5px] font-bold hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Buka Panduan di Pengaturan →
              </button>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={handleDismiss}
          className="w-full mt-4 h-9.5 rounded-xl bg-surface-container text-on-surface text-[12px] font-bold hover:bg-surface-container-high transition-colors active:scale-98 cursor-pointer shrink-0"
        >
          Nanti Saja
        </button>
      </div>
    </div>
  );
};
