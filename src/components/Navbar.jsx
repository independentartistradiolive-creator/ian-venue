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
    { to: '/artists?view=worlds', label: 'Artist Worlds' },
    { to: '/studio', label: 'Studio' },
    { to: '/uncensored', label: 'Uncensored 18+' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#030408]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="relative flex items-center justify-center rounded-xl border border-amber-400/40 bg-gradient-to-r from-red-600/35 via-black to-cyan-500/35 px-2.5 py-1 shadow-[0_0_24px_rgba(255,70,0,0.45)]">
            <Crown className="absolute -top-2.5 h-4 w-4 text-amber-400 drop-shadow" />
            <span className="bg-gradient-to-r from-orange-400 via-white to-cyan-300 bg-clip-text text-lg font-black tracking-tighter text-transparent">IAR</span>
          </div>
          <div>
            <div className="text-sm font-black tracking-[0.14em] text-white sm:text-base">INDEPENDENT ARTIST RADIO</div>
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">A Global Community • A Shared Frequency</div>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {links.map(({ to, label }) => {
            const active = pathname === to.split('?')[0] && !to.includes('?');
            return (
              <Link
                key={label}
                to={to}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold transition ${
                  active
                    ? 'border border-red-500 bg-gradient-to-r from-red-600/45 to-orange-500/30 text-white shadow-[0_0_20px_rgba(239,68,68,0.6)]'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {label}
              </Link>
            );
          })}
          <Link to="/studio?tab=pro" className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/15 px-3 py-1.5 text-xs font-extrabold text-amber-300 hover:bg-amber-500/25">
            <Crown className="h-3.5 w-3.5" /><span>Membership</span>
          </Link>
          <button onClick={handleInstall} className="inline-flex items-center gap-1 rounded-full border border-cyan-400/45 bg-cyan-500/15 px-3 py-1.5 text-xs font-extrabold text-cyan-200 hover:bg-cyan-500/25">
            <Download className="h-3.5 w-3.5" /><span>App</span>
          </button>
        </nav>
      </div>
    </header>
  );
}