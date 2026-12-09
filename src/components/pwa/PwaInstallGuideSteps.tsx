import React from 'react';

export const PwaInstallGuideSteps: React.FC = () => {
  return (
    <div className="space-y-2.5 text-left text-[11px] text-on-surface-variant">
      <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container">
        <p className="font-bold text-on-surface flex items-center gap-1.5 mb-1.5 text-[11.5px]">
          <span className="material-symbols-outlined text-[16px] text-emerald-600">phone_android</span>
          Pengguna Android (Google Chrome)
        </p>
        <ol className="list-decimal list-inside space-y-1 pl-1 text-[10.5px]">
          <li>
            Ketuk tombol menu titik tiga (<strong>⋮</strong>) di kanan atas browser.
          </li>
          <li>
            Pilih opsi <strong>&quot;Tambahkan ke Layar Utama&quot;</strong> atau{' '}
            <strong>&quot;Install Aplikasi&quot;</strong>.
          </li>
          <li>
            Ketuk <strong>&quot;Install&quot;</strong> pada jendela yang muncul.
          </li>
        </ol>
      </div>

      <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container">
        <p className="font-bold text-on-surface flex items-center gap-1.5 mb-1.5 text-[11.5px]">
          <span className="material-symbols-outlined text-[16px] text-blue-600">phone_iphone</span>
          Pengguna iPhone / iPad (Safari)
        </p>
        <ol className="list-decimal list-inside space-y-1 pl-1 text-[10.5px]">
          <li>
            Buka link ini di browser <strong>Safari</strong>.
          </li>
          <li>
            Ketuk tombol <strong>Bagikan (Share)</strong> ikon kotak berpanah ke atas di bawah layar.
          </li>
          <li>
            Gulir ke bawah dan pilih <strong>&quot;Tambah ke Layar Utama&quot; (Add to Home Screen)</strong>.
          </li>
          <li>
            Ketuk <strong>&quot;Tambah&quot;</strong> di pojok kanan atas.
          </li>
        </ol>
      </div>
    </div>
  );
};
