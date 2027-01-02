import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, Upload, PhoneCall, Music, Share2, Check, Flame, X, Send } from 'lucide-react';
import { useRadio } from '../context/RadioContext';

const fmt = (s) => (!s || s <= 0 ? '0:00' : `${Math.floor(s / 60)}:${Math.floor(s % 60) < 10 ? '0' : ''}${Math.floor(s % 60)}`);

export default function ArenaConsole({ onOpenRequest }) {
  const { isPlaying, togglePlay, volume, setVolume, nowPlaying, fireCount, addFire, shoutouts, submitShoutout, spectrum } = useRadio();
  const [copied, setCopied] = useState(false);
  const [tickSec, setTickSec] = useState(0);
  const [shoutOpen, setShoutOpen] = useState(false);
  const [shoutName, setShoutName] = useState('');
  const [shoutMsg, setShoutMsg] = useState('');
  const [shoutSent, setShoutSent] = useState('');

  useEffect(() => { setTickSec(0); }, [nowPlaying.songId, nowPlaying.elapsed]);
  useEffect(() => { const id = setInterval(() => setTickSec((s) => s + 1), 1000); return () => clearInterval(id); }, []);

  const curElapsed = nowPlaying.duration > 0 ? Math.min(nowPlaying.duration, nowPlaying.elapsed + tickSec) : 0;
  const pct = nowPlaying.duration > 0 ? Math.min(100, Math.round((curElapsed / nowPlaying.duration) * 100)) : 60;

  const handleShare = async () => {
    const data = { title: 'Independent Artist Radio', text: 'Tune in 24/7 to Independent Artist Radio!', url: 'https://independentartistradio.com' };
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { navigator.clipboard?.writeText('https://independentartistradio.com'); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  const handlePostShoutout = async (e) => {
    e.preventDefault();
    if (!shoutMsg.trim()) return;
    setShoutSent('Posting...');
    const ok = await submitShoutout(shoutName, shoutMsg);
    setShoutSent(ok ? 'Live on the ticker!' : 'Sent! Call/Text 651-317-3966 anytime.');
    if (ok) { setShoutMsg(''); setTimeout(() => { setShoutOpen(false); setShoutSent(''); }, 1100); }
  };

  const liveFeed = shoutouts.map((r) => `${r.name ? `${r.name}: ` : ''}${r.message || r.shoutout || r.text || ''}`).filter(Boolean).join('   •   ');
  const ticker = `${liveFeed ? `💬 ${liveFeed}   •   ` : ''}👑 FOR INDEPENDENT ARTISTS, BY INDEPENDENT ARTISTS   •   📞 SHOUTOUT HOTLINE: 651-317-3966   •   ${nowPlaying.nextTitle ? `⏭️ UP NEXT: ${nowPlaying.nextTitle.toUpperCase()}   •   ` : ''}#IARLIVE   •   `;
  const chromeBtn = 'group flex items-center justify-center gap-2 rounded-full border border-white/25 bg-gradient-to-b from-[#2f3542] via-[#171a22] to-[#0a0c10] px-3 py-2.5 text-[11px] font-black tracking-wider text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_18px_rgba(0,0,0,0.85)] transition hover:scale-[1.03] hover:border-white/50';

  return (
    <div className="relative mx-auto w-full max-w-[1380px]">
      <div className="relative w-full overflow-hidden rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,1)]">
        <img src="/Iar-main-stage-shell.png" alt="Independent Artist Radio Main Stage" className="hidden w-full select-none object-cover md:block" />

        <div className="hidden md:grid md:absolute md:left-[12.2%] md:right-[12.2%] md:top-[39.6%] md:bottom-[15.2%] md:grid-cols-12 md:items-center md:gap-3 md:px-2">
          <div className="col-span-2 flex flex-col justify-center gap-3.5">
            <Link to="/studio" className={`${chromeBtn} hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_20px_rgba(255,80,0,0.55)]`}>
              <Upload className="h-4 w-4 shrink-0 text-orange-400" /><span>SUBMIT MUSIC</span>
            </Link>
            <button onClick={() => setShoutOpen(true)} className={`${chromeBtn} flex-col gap-0.5 py-2 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_20px_rgba(239,68,68,0.55)]`}>
              <span className="inline-flex items-center gap-1.5"><PhoneCall className="h-3.5 w-3.5 text-red-400" /><span>SHOUTOUT</span></span>
              <span className="text-[9px] font-extrabold text-amber-300">651-317-3966</span>
            </button>
          </div>              <a href="tel:6513173966" className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-black text-amber-300 hover:bg-white/10">
                              <a href="tel:6513173966" className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-black text-amber-300 hover:bg-white/10">
                Call / Text Voicemail: 651-317-3966
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}<div className="mt-4 border-t border-white/10 pt-3 text-center"><a href="tel:6513173966" className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-black text-amber-300">Call / Text Voicemail: 651-317-3966</a></div></div></div>)}</div>);}