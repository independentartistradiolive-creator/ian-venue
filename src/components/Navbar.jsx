import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Radio, Users, Mic2 } from 'lucide-react';

export default function Navbar() {
  const { pathname } = useLocation();
  const nav = [
    { to: '/', label: 'Main Stage', icon: Radio },
    { to: '/artists', label: 'All Artists', icon: Users },
    { to: '/studio', label: 'Artist Studio', icon: Mic2 },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07090f]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-sky-400 font-black text-black">
            IAR
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-wide text-white">INDEPENDENT ARTIST RADIO</div>
            <div className="text-[11px] font-medium text-sky-300">Digital Music Venue &amp; Network</div>
          </div>
        </Link>
        <nav className="flex items-center gap-1.5 sm:gap-2">
          {nav.map(({ to, label, icon: Icon }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-gradient-to-r from-orange-500 to-sky-400 text-black shadow'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
