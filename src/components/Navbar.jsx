import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Crown, Download } from 'lucide-react';

export default function Navbar() {
  const { pathname } = useLocation();
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const fn = (e) => { e.preventDefault(); setInstallPrompt(e); };
    window.addEventListener('beforeinstallprompt', fn);
    return () => window.removeEventListener('beforeinstallprompt', fn);
  }, []);

  const handleInstall = async () => {
    if (installPrompt) { installPrompt.prompt(); await installPrompt.userChoice; setInstallPrompt(null); }
    else alert('Tap your browser menu (⋮ or Share) -> "Add to Home Screen" / "Install App".');
  };

  const links = [
    { to: '/', label: 'Main Stage' },
    { to: '/artists', label: 'All Artists' },
    { to: '/studio', label: 'Studio' },
    { to: '/uncensored', label: 'Uncensored 18+' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#020306]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <div className="relative flex items-center justify-center rounded-xl border border-amber-400/50 bg-gradient-to-b from-zinc-800 via-black to-zinc-950 px-3 py-1 shadow-[0_0_20px_rgba(220,38,38,0.45)]">
            <Crown className="absolute -top-2.5 h-4 w-4 text-amber-400" />
            <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-lg font-black tracking-tighter text-transparent">IAR</span>
          </div>
          <div>
            <div className="text-sm font-black tracking-[0.14em] text-white sm:text-base">INDEPENDENT ARTIST RADIO</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-400/90">A Global Community • A Shared Frequency</div>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {links.map(({ to, label }) => {
            const active = pathname === to;
            return (
              <Link
                key={label}
                to={to}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                  active
                    ? 'border border-red-500 bg-gradient-to-b from-red-600 to-red-800 text-white shadow-[0_0_20px_rgba(220,38,38,0.65)]'
                    : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link to="/studio?tab=pro" className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-gradient-to-b from-amber-500/25 to-black px-3.5 py-1.5 text-xs font-extrabold text-amber-300 hover:border-amber-300">
            <Crown className="h-3.5 w-3.5" /><span>Membership</span>
          </Link>
          <button onClick={handleInstall} className="inline-flex items-center gap-1 rounded-full border border-zinc-500/60 bg-gradient-to-b from-zinc-700 to-zinc-900 px-3.5 py-1.5 text-xs font-extrabold text-zinc-100 hover:border-white">
            <Download className="h-3.5 w-3.5" /><span>App</span>
          </button>
        </nav>
      </div>
    </header>
  );
}