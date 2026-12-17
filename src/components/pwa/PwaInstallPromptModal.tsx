import React, { useEffect, useState } from 'react';
import { PwaInstallGuideSteps, isIosDevice } from './PwaInstallGuideSteps';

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
  const [isIos, setIsIos] = useState(false);
  const [showAndroidGuide, setShowAndroidGuide] = useState(false);
  const [promptNotice, setPromptNotice] = useState<string | null>(null);
  const [showInstalledSuccess, setShowInstalledSuccess] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setIsIos(isIosDevice());

    const handleInstalled = () => {
      localStorage.setItem(INSTALLED_KEY, 'true');
      setIsOpen(false);
      setShowAndroidGuide(false);
      setPromptNotice(null);
      (window as any).deferredPwaPrompt = null;
    };

    window.addEventListener('appinstalled', handleInstalled);

    if (isPwaInstalled() || sessionStorage.getItem(DISMISSED_SESSION_KEY) === '1') {
      return () => window.removeEventListener('appinstalled', handleInstalled);
    }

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
    setShowAndroidGuide(false);
    setPromptNotice(null);
  };

  const handleDirectInstall = async () => {
    const promptEvent = (window as any).deferredPwaPrompt;
    if (promptEvent) {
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
        setPromptNotice('Silakan pasang manual lewat menu browser:');
        setShowAndroidGuide(true);
        return;
      }
    }
    setPromptNotice('Pasang otomatis belum tersedia di browser ini. Ikuti langkah singkat berikut:');
    setShowAndroidGuide(true);
  };

  const handleOpenSettingsGuide = () => {
    sessionStorage.setItem(DISMISSED_SESSION_KEY, '1');
    setIsOpen(false);
    setShowAndroidGuide(false);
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
            <strong>Jepang Mandiri</strong> kini tersedia di layar utama HP Anda dan siap dipakai kapan saja, termasuk saat offline.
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
          {isIos
            ? 'Pasang langsung ke Layar Utama iPhone lewat Safari agar bisa diakses cepat & offline.'
            : 'Akses cepat dari layar utama HP dan tetap lancar dipakai offline di Jepang.'}
        </p>

        {/* iOS: Automatically show concise Safari install guide (Apple does not support 1-click web install) */}
        {isIos ? (
          <div className="w-full mt-4 space-y-3">
            <PwaInstallGuideSteps platform="ios" />
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleDismiss}
                className="w-full h-9.5 rounded-xl bg-primary-container text-white text-[12px] font-bold shadow-2xs hover:brightness-105 active:scale-98 transition-all cursor-pointer"
              >
                Mengerti
              </button>
              {onOpenSettingsGuide && (
                <button
                  type="button"
                  onClick={handleOpenSettingsGuide}
                  className="text-[11.5px] font-semibold text-primary hover:underline cursor-pointer py-0.5"
                >
                  Lihat lagi di Pengaturan →
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Android / Desktop: Direct Install button + optional clean Panduan toggle */
          <div className="w-full mt-4 space-y-3">
            {promptNotice && (
              <p className="text-[11px] font-medium text-primary text-left leading-snug">
                {promptNotice}
              </p>
            )}

            {showAndroidGuide && <PwaInstallGuideSteps platform="android" />}

            <div className="flex gap-2 w-full">
              <button
                type="button"
                onClick={handleDismiss}
                className="flex-1 h-9.5 rounded-xl bg-surface-container text-on-surface text-[12px] font-bold hover:bg-surface-container-high transition-colors active:scale-98 cursor-pointer"
              >
                Nanti Saja
              </button>
              <button
                type="button"
                onClick={handleDirectInstall}
                className="flex-1 h-9.5 rounded-xl bg-primary-container text-white text-[12px] font-bold shadow-2xs hover:brightness-105 transition-all active:scale-98 cursor-pointer"
              >
                Pasang
              </button>
            </div>

            <div className="flex items-center justify-center gap-3 text-[11.5px]">
              <button
                type="button"
                onClick={() => {
                  setPromptNotice(null);
                  setShowAndroidGuide((prev) => !prev);
                }}
                className="font-semibold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
              >
                {showAndroidGuide ? 'Sembunyikan panduan' : 'Panduan cara pasang'}
              </button>
              {onOpenSettingsGuide && (
                <>
                  <span className="text-outline-variant">·</span>
                  <button
                    type="button"
                    onClick={handleOpenSettingsGuide}
                    className="font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Pengaturan
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
