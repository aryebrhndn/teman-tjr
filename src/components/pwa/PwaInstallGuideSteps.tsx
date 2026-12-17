import React from 'react';

export function isIosDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent.toLowerCase();
  const isTouchMac =
    window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1;
  return /iphone|ipad|ipod/.test(ua) || isTouchMac;
}

interface PwaInstallGuideStepsProps {
  platform?: 'all' | 'ios' | 'android';
}

export const PwaInstallGuideSteps: React.FC<PwaInstallGuideStepsProps> = ({
  platform = 'all',
}) => {
  const showAndroid = platform === 'all' || platform === 'android';
  const showIos = platform === 'all' || platform === 'ios';

  return (
    <div className="space-y-2.5 text-left text-[11px] text-on-surface-variant">
      {showAndroid && (
        <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container">
          <p className="font-bold text-on-surface flex items-center gap-1.5 mb-1.5 text-[11.5px]">
            <span className="material-symbols-outlined text-[16px] text-emerald-600">phone_android</span>
            Android (Google Chrome)
          </p>
          <ol className="list-decimal list-inside space-y-1 pl-0.5 text-[11px] leading-relaxed">
            <li>
              Ketuk menu titik tiga (<strong>⋮</strong>) di pojok kanan atas browser.
            </li>
            <li>
              Pilih <strong>&quot;Install Aplikasi&quot;</strong> atau{' '}
              <strong>&quot;Tambahkan ke Layar Utama&quot;</strong>.
            </li>
            <li>
              Ketuk <strong>&quot;Install&quot;</strong> untuk memasang ke layar utama.
            </li>
          </ol>
        </div>
      )}

      {showIos && (
        <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container">
          <p className="font-bold text-on-surface flex items-center gap-1.5 mb-1.5 text-[11.5px]">
            <span className="material-symbols-outlined text-[16px] text-blue-600">phone_iphone</span>
            iPhone / iPad (Safari)
          </p>
          <ol className="list-decimal list-inside space-y-1 pl-0.5 text-[11px] leading-relaxed">
            <li>
              Pastikan membuka lewat browser <strong>Safari</strong>.
            </li>
            <li>
              Ketuk ikon <strong>Bagikan (Share)</strong> kotak berpanah ke atas di bagian bawah layar.
            </li>
            <li>
              Gulir ke bawah, pilih <strong>&quot;Tambah ke Layar Utama&quot;</strong> (<em>Add to Home Screen</em>), lalu ketuk <strong>&quot;Tambah&quot;</strong>.
            </li>
          </ol>
        </div>
      )}
    </div>
  );
};
