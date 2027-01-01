import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Radio, Users, Mic2, Flame, Download } from 'lucide-react';

export default function Navbar() {
  const { pathname } = useLocation();
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
    } else {
      alert('To install IAR App: tap your browser menu (⋮ or Share) and select "Add to Home Screen" / "Install App".');
    }
  };

  const nav = [
    { to: '/', label: 'Main Stage', icon: Radio },
    { to: '/uncensored', label: 'Uncensored 18+', icon: Flame },
    { to: '/artists', label: 'All Artists', icon: Users },
    { to: '/studio', label: 'Artist Studio', icon: Mic2 },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030408]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src="/iar-logo.png" alt="IAR Crowned Mic" className="h-10 w-10 rounded-xl object-contain ring-1 ring-white/20" />
          <div>
            <div className="text-sm font-black tracking-wider text-white">INDEPENDENT ARTIST RADIO</div>
            <div className="text-[11px] font-semibold text-cyan-300">A Global Community • A Shared Frequency</div>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {nav.map(({ to, label, icon: Icon }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-gradient-to-r from-red-600 via-orange-500 to-cyan-400 text-black shadow-lg'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </Link>
            );
          })}
          <button
            onClick={handleInstall}
            className="flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-extrabold text-cyan-200 transition hover:bg-cyan-500/25"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Install App</span>
          </button>
        </div>
      </div>
    </header>
  );
}