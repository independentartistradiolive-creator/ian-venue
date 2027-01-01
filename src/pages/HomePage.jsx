import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X, Flame, RotateCcw } from 'lucide-react';
import ArenaConsole from '../components/ArenaConsole';
import { useRadio } from '../context/RadioContext';
import { pb, getFileUrl } from '../lib/pb';

export default function HomePage() {
  const { nowPlaying } = useRadio();
  const [spotlights, setSpotlights] = useState([]);
  const [reqOpen, setReqOpen] = useState(false);
  const [reqTracks, setReqTracks] = useState([]);
  const [reqSearch, setReqSearch] = useState('');
  const [reqStatus, setReqStatus] = useState('');

  useEffect(() => {
    pb.collection('artists').getList(1, 9, { filter: 'status = "approved"', sort: '-is_featured_spotlight,-created' })
      .then((res) => setSpotlights(res.items)).catch(() => {});
  }, []);

  const azHost = 'az11' + '.yesstreaming.net';
  const openRequestModal = async (prefill = '') => {
    setReqSearch(prefill);
    setReqOpen(true);
    setReqStatus('');
    if (reqTracks.length === 0) {
      try {
        const res = await fetch(`https://${azHost}/api/station/independent_artist_radio_/requests`);
        if (res.ok) setReqTracks(await res.json());
      } catch {}
    }
  };

  const submitRequest = async (reqUrl) => {
    setReqStatus('Queueing track in IAR studio...');
    try {
      const res = await fetch(`https://${azHost}${reqUrl}`, { method: 'POST' });
      const data = await res.json();
      setReqStatus(data?.message || 'Track queued! Listen live on IAR.');
    } catch { setReqStatus('Request sent! Check back on air shortly.'); }
  };

  const filteredRequests = reqTracks.filter((t) => `${t?.song?.title || ''} ${t?.song?.artist || ''}`.toLowerCase().includes(reqSearch.toLowerCase()));
  const cardGlows = [
    'border-red-500/60 from-red-950/75 via-black/90 to-black shadow-[0_0_30px_rgba(239,68,68,0.3)]',
    'border-cyan-400/60 from-cyan-950/75 via-black/90 to-black shadow-[0_0_30px_rgba(34,211,238,0.3)]',
    'border-amber-400/60 from-amber-950/75 via-black/90 to-black shadow-[0_0_30px_rgba(245,158,11,0.3)]',
  ];

  return (
    <div className="relative z-10 mx-auto max-w-[1440px] space-y-10 px-4 pb-24 pt-3 sm:px-6">
      <ArenaConsole onOpenRequest={openRequestModal} />

      {/* Glossy Reflective Stage Divider */}
      <div className="mx-auto h-1.5 max-w-6xl rounded-full bg-gradient-to-r from-red-500/70 via-white/30 to-cyan-400/70 blur-[1px]" />

      {/* SEPARATE PROMINENT RECENTLY PLAYED TRACK CARDS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-5 w-1 rounded-full bg-cyan-400" />
            <h2 className="text-lg font-black italic tracking-wider text-white sm:text-xl">RECENTLY PLAYED ON AIR</h2>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-white/55">Tap any card to re-request</span>
        </div>

        {nowPlaying.history.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-black/60 p-6 text-xs text-white/60">Loading live broadcast history...</div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nowPlaying.history.slice(0, 8).map((item, idx) => (
              <button
                key={idx}
                onClick={() => openRequestModal(item?.song?.title || '')}
                className="group flex items-center gap-3.5 rounded-2xl border border-white/15 bg-[#080b14]/90 p-3 text-left transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(0,210,255,0.25)]"
              >
                <img src={item?.song?.art || '/iar-logo.png'} alt={item?.song?.title} className="h-16 w-16 shrink-0 rounded-xl border border-white/15 object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-black text-white">{item?.song?.title}</div>
                  <div className="truncate text-xs font-bold text-cyan-300">{item?.song?.artist}</div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-orange-400">
                    <RotateCcw className="h-3 w-3" /><span>Request Again</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* FEATURED ARTIST WORLDS */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="h-5 w-1 rounded-full bg-red-500" />
            <h2 className="text-lg font-black italic tracking-wider text-white sm:text-xl">FEATURED ARTIST WORLDS</h2>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/uncensored" className="inline-flex items-center gap-1.5 rounded-full border border-red-500/50 bg-red-600/20 px-3.5 py-1 text-xs font-black text-red-200 hover:bg-red-600/30">
              <Flame className="h-3.5 w-3.5 text-red-400" /><span>IAR UNCENSORED (18+)</span>
            </Link>
            <Link to="/artists" className="inline-flex items-center gap-1 text-xs font-black tracking-wider text-white/85 hover:text-cyan-300">
              <span>EXPLORE ALL ARTISTS</span><ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {spotlights.length === 0 ? (
          <div className="rounded-2xl border border-white/15 bg-black/60 p-8 text-center text-sm text-white/70">
            Step into the <Link to="/studio" className="font-black text-orange-400 underline">Artist Studio</Link> to launch the first Featured Artist World!
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {spotlights.map((artist, idx) => (
              <Link key={artist.id} to={`/artist/${artist.slug}`} className={`group relative flex h-32 items-center justify-between overflow-hidden rounded-2xl border bg-gradient-to-r p-4 transition hover:-translate-y-1 ${cardGlows[idx % 3]}`}>
                <img src={artist.avatar ? getFileUrl(artist, artist.avatar) : '/iar-logo.png'} alt={artist.artist_name} className="h-24 w-24 shrink-0 rounded-xl border border-white/20 object-cover shadow-xl transition group-hover:scale-105" />
                <div className="ml-4 flex min-w-0 flex-1 flex-col items-end text-right">
                  <h3 className="truncate text-lg font-black uppercase tracking-wide text-white">{artist.artist_name}</h3>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-white/30 bg-black/60 px-3.5 py-1 text-[10px] font-black tracking-widest text-white group-hover:border-cyan-300">
                    <span>ARTIST WORLD</span><ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {reqOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-3xl border border-white/20 bg-[#070912] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white">🎵 Request a Track on Air</h3>
              <button onClick={() => setReqOpen(false)} className="rounded-full bg-white/10 p-1.5 text-white/70 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <input type="text" placeholder="Search station playlist..." value={reqSearch} onChange={(e) => setReqSearch(e.target.value)} className="mt-4 w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none" />
            {reqStatus && <div className="mt-2 text-xs font-bold text-cyan-300">{reqStatus}</div>}
            <div className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1">
              {filteredRequests.slice(0, 30).map((item) => (
                <div key={item.request_id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/50 p-2.5">
                  <div className="min-w-0"><div className="truncate text-xs font-bold text-white">{item?.song?.title}</div><div className="truncate text-[11px] text-cyan-300">{item?.song?.artist}</div></div>
                  <button onClick={() => submitRequest(item.request_url)} className="shrink-0 rounded-full bg-gradient-to-r from-red-600 to-cyan-400 px-3 py-1 text-[11px] font-black text-black">Request</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}