import React from 'react';

interface HeaderProps {
  currentTab: string;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onOpenSettings }) => {
  const tabTitles: Record<string, string> = {
    beranda: 'Beranda',
    itinerary: 'Itinerary',
    biaya: 'Biaya',
    ibadah: 'Ibadah',
    bekal: 'Bekal',
    settings: 'Pengaturan',
    admin: 'Admin',
  };

  return (
    <header
      style={{
        backgroundColor: 'var(--color-header-bg)',
        color: 'var(--color-header-fg)',
        borderBottom: '1px solid var(--color-header-border)',
      }}
      className="fixed top-0 inset-x-0 z-30 shadow-xs pt-safe transition-colors"
    >
      {/* Decorative Top Accent Stripe */}
      <div className="w-full h-[3px] flex shrink-0">
        <div className="w-[30%]" style={{ backgroundColor: 'var(--color-header-stripe-red)' }}></div>
        <div className="w-[70%]" style={{ backgroundColor: 'var(--color-header-stripe-yellow, #ff9d0b)' }}></div>
      </div>

      <div className="h-[66px] sm:h-[70px] px-4 py-2.5 max-w-xl mx-auto flex items-center justify-between">
        {/* Brand & Slogan */}
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/logo-jepang-mandiri.png"
            alt="Logo Jepang Mandiri"
            className="w-9 h-9 rounded-full object-cover border border-black/15 shadow-2xs bg-[#ff9d0b] shrink-0"
          />
          <div className="flex flex-col justify-center leading-none min-w-0">
            <span className="font-extrabold text-[15.5px] tracking-tight leading-tight">
              Jepang Mandiri
            </span>
            <span
              style={{ color: 'var(--color-header-muted)' }}
              className="text-[10.5px] flex items-center gap-1.5 mt-1 font-medium tracking-tight leading-none truncate"
            >
              <span
                style={{ backgroundColor: 'var(--color-header-dot, #a90008)' }}
                className="w-1.5 h-1.5 rounded-full inline-block shrink-0"
              ></span>
              Catatan Rencana &amp; Info ke Jepang
            </span>
          </div>
        </div>

        {/* Tab Indicator & Settings Button */}
        <div className="flex items-center gap-1.5 shrink-0 ml-2">
          <span
            style={{ backgroundColor: 'var(--color-header-btn-bg)' }}
            className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full hidden sm:inline-block"
          >
            {tabTitles[currentTab] || 'Companion'}
          </span>
          <button
            type="button"
            aria-label="Pengaturan"
            title="Pengaturan"
            onClick={onOpenSettings}
            style={{ backgroundColor: 'var(--color-header-btn-bg)' }}
            className="w-8.5 h-8.5 flex items-center justify-center rounded-xl hover:opacity-90 transition-all active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[19px]">settings</span>
          </button>
        </div>
      </div>
    </header>
  );
};
