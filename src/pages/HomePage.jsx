import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Sparkles, Music, Calendar, ArrowRight, Share2, PhoneCall, Flame, X, Check } from 'lucide-react';
import { useRadio } from '../context/RadioContext';
import { pb, getFileUrl } from '../lib/pb';

export default function HomePage() {
  const { isPlaying, togglePlay, nowPlaying, fireCount, addFire } = useRadio();
  const [spotlights, setSpotlights] = useState([]);
  const [releases, setReleases] = useState([]);
  const [events, setEvents] = useState([]);
  const [reqOpen, setReqOpen] = useState(false);
  const [reqTracks, setReqTracks] = useState([]);
  const [reqSearch, setReqSearch] = useState('');
  const [reqStatus, setReqStatus] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    pb.collection('artists').getList(1, 8, { filter: 'status = "approved"', sort: '-is_featured_spotlight,-created' })
      .then((res) => setSpotlights(res.items)).catch(() => {});
    pb.collection('releases').getList(1, 6, { filter: 'status = "approved"', expand: 'artist', sort: '-created' })
      .then((res) => setReleases(res.items)).catch(() => {});
    pb.collection('events').getList(1, 4, { expand: 'artist', sort: 'event_date' })
      .then((res) => setEvents(res.items)).catch(() => {});
  }, []);

  const openRequestModal = async () => {
    setReqOpen(true);
    setReqStatus('');
    if (reqTracks.length === 0) {
      try {
        const res = await fetch('https://yesstreaming.net');
        if (res.ok) setReqTracks(await res.json());
      } catch {}
    }
  };

  const submitRequest = async (reqUrl) => {
    setReqStatus('Sending request to IAR studio...');
    try {
      const res = await fetch(`https://yesstreaming.net${reqUrl}`, { method: 'POST' });
      const data = await res.json();
      setReqStatus(data?.message || 'Track queued! Listen live on IAR.');
    } catch {
      setReqStatus('Request sent! Check back on air shortly.');
    }
  };

  const handleShare = async () => {
    const shareData = { title: 'Independent Artist Radio', text: 'Tune in 24/7 to Independent Artist Radio!', url: 'https://independentartistradio.com' };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch {}
    } else {
      navigator.clipboard?.writeText('https://independentartistradio.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const filteredRequests = reqTracks.filter((t) =>
    `${t?.song?.title || ''} ${t?.song?.artist || ''}`.toLowerCase().includes(reqSearch.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pb-28 pt-6">
      <section className="fire-ice-glow relative overflow-hidden rounded-3xl border border-white/15 bg-[#060811] p-5 sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-red-600/20 via-transparent to-cyan-500/20" />
        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-black/60 px-4 py-2 text-xs font-bold">
            <span className="inline-flex items-center gap-2 text-red-400">
              <span className="h-2 w-2 animate-ping rounded-full bg-red-500" /> ON AIR • LIVE 24/7
            </span>
            <span className="text-amber-300">👑 FOR INDEPENDENT ARTISTS, BY INDEPENDENT ARTISTS • #IARLIVE</span>
          </div>
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="flex items-center gap-4 sm:gap-5 lg:col-span-7">
              <img src={nowPlaying.art || '/iar-logo.png'} alt={nowPlaying.title} className="h-24 w-24 shrink-0 rounded-2xl border-2 border-white/20 object-cover shadow-2xl sm:h-32 sm:w-32" />
              <div className="min-w-0 space-y-1.5">
                <div className="text-[11px] font-extrabold uppercase tracking-widest text-cyan-300">Now Playing on Main Stage</div>
                <h1 className="truncate text-2xl font-black text-white sm:text-3xl">{nowPlaying.title}</h1>
                <div className="truncate text-base font-bold text-orange-400">{nowPlaying.artist}</div>
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button onClick={togglePlay} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-cyan-400 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black shadow-lg">
                    {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
                    <span>{isPlaying ? 'Pause Live' : 'Tune In Live'}</span>
                  </button>
                  <button onClick={addFire} className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/50 bg-orange-500/15 px-3.5 py-2 text-xs font-black text-orange-300">
                    <img src="/iar-fire-mascot.gif" alt="Fire" className="h-5 w-5 rounded-full object-cover" />
                    <span>{fireCount} FIRE</span>
                  </button>
                  <button onClick={openRequestModal} className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-extrabold text-cyan-200">
                    <Music className="h-3.5 w-3.5" />
                    <span>Request Track</span>
                  </button>
                  <button onClick={handleShare} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white/85">
                    {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Share2 className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied!' : 'Share'}</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-black/55 p-4 lg:col-span-5">
              <div className="mb-2.5 text-[11px] font-black uppercase tracking-widest text-white/60">Recently Played</div>
              <div className="space-y-2">
                {nowPlaying.history.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 rounded-xl bg-white/[0.03] p-2">
                    <img src={item?.song?.art || '/iar-logo.png'} alt="" className="h-9 w-9 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold text-white">{item?.song?.title}</div>
                      <div className="truncate text-[11px] text-cyan-300">{item?.song?.artist}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            <Link to="/studio" className="flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-xs font-black uppercase text-white hover:bg-white/10">
              <Sparkles className="h-4 w-4 text-orange-400" /><span>Submit Your Music / Studio</span>
            </Link>
            <Link to="/uncensored" className="flex items-center justify-center gap-2 rounded-2xl border border-red-500/50 bg-red-600/20 px-4 py-3 text-xs font-black uppercase text-red-200 hover:bg-red-600/30">
              <Flame className="h-4 w-4 text-red-400" /><span>Watch IAR Uncensored (18+)</span>
            </Link>
            <a href="tel:6513173966" className="flex items-center justify-center gap-2 rounded-2xl border border-cyan-400/40 bg-gradient-to-r from-red-600/25 to-cyan-500/25 px-4 py-3 text-xs font-black text-amber-300">
              <PhoneCall className="h-4 w-4 text-cyan-300" /><span>Text/Voicemail Shoutout: 651-317-3966</span>
            </a>
          </div>
        </div>
      </section>
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-black text-white">Artist Spotlights</h2>
            <p className="text-xs text-white/60">Verified creators featured across Independent Artist Radio</p>
          </div>
          <Link to="/artists" className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:underline">
            <span>View All Artists</span><ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        {spotlights.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center text-sm text-white/60">
            Artist Spotlight stage is ready — launch your artist page in the <Link to="/studio" className="font-bold text-orange-400 underline">Artist Studio</Link>!
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {spotlights.map((artist) => (
              <Link key={artist.id} to={`/artist/${artist.slug}`} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0a0d16] transition hover:-translate-y-1 hover:border-cyan-400/50">
                <div className="aspect-square w-full bg-white/5">
                  {artist.avatar ? (
                    <img src={getFileUrl(artist, artist.avatar)} alt={artist.artist_name} className="h-full w-full object-cover transition group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-3xl font-black text-white/30">{artist.artist_name?.slice(0, 2).toUpperCase()}</div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="truncate font-bold text-white">{artist.artist_name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-white/60">{artist.bio || 'Independent Artist Network Creator'}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <h2 className="flex items-center gap-2 text-xl font-black text-white"><Music className="h-5 w-5 text-orange-400" /><span>Latest Releases</span></h2>
          {releases.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-xs text-white/55">New singles and beat packs uploaded by approved artists appear here.</div>
          ) : (
            releases.map((rel) => (
              <div key={rel.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0a0d16] p-3.5">
                <div>
                  <div className="font-bold text-white">{rel.title}</div>
                  <div className="text-xs text-cyan-300">{rel.expand?.artist?.artist_name || 'Independent Artist'}</div>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs">{rel.release_type || 'Single'}</span>
              </div>
            ))
          )}
        </div>
        <div className="space-y-3 lg:col-span-5">
          <h2 className="flex items-center gap-2 text-xl font-black text-white"><Calendar className="h-5 w-5 text-cyan-400" /><span>Upcoming Stage Events</span></h2>
          {events.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-xs text-white/55">Radio takeovers and live shows posted by artists appear here.</div>
          ) : (
            events.map((ev) => (
              <div key={ev.id} className="rounded-xl border border-white/10 bg-[#0a0d16] p-3.5">
                <div className="text-xs font-bold text-orange-400">{new Date(ev.event_date).toLocaleDateString()}</div>
                <div className="font-bold text-white">{ev.title}</div>
              </div>
            ))
          )}
        </div>
      </section>

      {reqOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0a0d16] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white">🎵 Request a Track on Air</h3>
              <button onClick={() => setReqOpen(false)} className="rounded-full bg-white/10 p-1.5 text-white/70 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <input type="text" placeholder="Search station playlist by song or artist..." value={reqSearch} onChange={(e) => setReqSearch(e.target.value)} className="mt-4 w-full rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none" />
            {reqStatus && <div className="mt-2 text-xs font-bold text-cyan-300">{reqStatus}</div>}
            <div className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1">
              {filteredRequests.length === 0 ? (
                <div className="py-6 text-center text-xs text-white/50">Loading requestable tracks...</div>
              ) : (
                filteredRequests.slice(0, 30).map((item) => (
                  <div key={item.request_id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-2.5">
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-white">{item?.song?.title}</div>
                      <div className="truncate text-[11px] text-cyan-300">{item?.song?.artist}</div>
                    </div>
                    <button onClick={() => submitRequest(item.request_url)} className="shrink-0 rounded-full bg-gradient-to-r from-red-600 to-cyan-400 px-3 py-1 text-[11px] font-black text-black">Request</button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}