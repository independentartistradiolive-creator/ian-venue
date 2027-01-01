import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, ShieldAlert, ArrowLeft, Sparkles } from 'lucide-react';
import { pb, getFileUrl } from '../lib/pb';
import { useRadio } from '../context/RadioContext';

export default function UncensoredPage() {
  const { pauseRadioForMedia } = useRadio();
  const [verified, setVerified] = useState(() => localStorage.getItem('iar_18_plus') === 'true');
  const [videos, setVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);
  const [fireMap, setFireMap] = useState({});

  useEffect(() => {
    pb.collection('videos').getFullList({ filter: 'status = "approved"', expand: 'artist', sort: '-created' })
      .then((items) => { setVideos(items); if (items.length > 0) setActiveVideo(items[0]); }).catch(() => {});
  }, []);

  const getEmbedUrl = (url) => {
    if (!url) return '';
    const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/);
    return yt ? `https://youtube.com{yt[1]}?autoplay=1` : url;
  };

  if (!verified) {
    return (
      <div className="relative z-10 mx-auto max-w-lg px-4 pb-28 pt-14">
        <div className="rounded-3xl border-2 border-zinc-600 bg-zinc-950/95 p-8 text-center shadow-[0_0_60px_rgba(255,60,0,0.25)]">
          <div className="mx-auto inline-block -rotate-2 rounded-lg border-2 border-amber-400 bg-black px-3 py-1 text-xs font-black tracking-widest text-amber-400">RAW • UNFILTERED • NO ALGORITHM</div>
          <ShieldAlert className="mx-auto mt-4 h-12 w-12 text-red-500" />
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white">IAR UNCENSORED (18+)</h1>
          <p className="mt-2 text-xs leading-relaxed text-zinc-300">
            Zero corporate censorship. Raw street visuals, explicit lyrics, and unfiltered independent art for grown folks only. Confirm you are 18+ to enter.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button onClick={() => { localStorage.setItem('iar_18_plus', 'true'); setVerified(true); }} className="rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-6 py-3 text-xs font-black uppercase tracking-wider text-black">
              I Am 18+ — Enter Uncensored
            </button>
            <Link to="/" className="rounded-xl border border-white/20 px-6 py-3 text-xs font-bold text-white/80 hover:bg-white/10">Back to Main Stage</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 mx-auto max-w-5xl space-y-6 px-4 pb-28 pt-6">
      <div className="rounded-3xl border-2 border-zinc-700 bg-zinc-950/95 p-5 shadow-2xl sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div>
            <div className="inline-block -rotate-1 rounded bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-black">IAR UNCENSORED • UNFILTERED • 18+</div>
            <h1 className="mt-1.5 text-2xl font-black text-white sm:text-3xl">{activeVideo?.title || 'IAR Uncensored Street Stage'}</h1>
            <p className="text-xs font-bold text-amber-400">{activeVideo?.expand?.artist?.artist_name || 'Algorithm-Free Independent Creators'}</p>
          </div>
          {activeVideo && (
            <button onClick={() => setFireMap((m) => ({ ...m, [activeVideo.id]: (m[activeVideo.id] || 0) + 1 }))} className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-400/15 px-4 py-2 text-xs font-black text-amber-300">
              <Flame className="h-4 w-4 text-orange-500" /><span>{fireMap[activeVideo.id] || 0} FIRE</span>
            </button>
          )}
        </div>
        <div className="aspect-video w-full overflow-hidden rounded-2xl border-2 border-zinc-800 bg-black">
          {!activeVideo ? (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center">
              <p className="text-base font-black text-white">RAW STREET STAGE READY</p>
              <p className="mt-1 max-w-md text-xs text-zinc-400">Pro artists drop explicit, unedited music videos here with zero shadowbans.</p>
            </div>
          ) : activeVideo.video_file ? (
            <video controls onPlay={pauseRadioForMedia} src={getFileUrl(activeVideo, activeVideo.video_file)} className="h-full w-full" />
          ) : (
            <iframe src={getEmbedUrl(activeVideo.external_video_url)} title={activeVideo.title} allow="autoplay; fullscreen" allowFullScreen onLoad={pauseRadioForMedia} className="h-full w-full" />
          )}
        </div>
        {videos.length > 0 && (
          <div className="mt-5 space-y-2">
            {videos.map((vid, idx) => (
              <button key={vid.id} onClick={() => { pauseRadioForMedia(); setActiveVideo(vid); }} className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-bold ${activeVideo?.id === vid.id ? 'border-amber-400 bg-amber-400/15 text-white' : 'border-zinc-800 bg-black text-zinc-300'}`}>
                <span>{idx + 1}. {vid.title}</span><span className="text-amber-400">{activeVideo?.id === vid.id ? 'ON AIR' : 'WATCH ▶'}</span>
              </button>
            ))}
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/studio?tab=pro" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 px-5 py-2.5 text-xs font-black uppercase text-black"><Sparkles className="h-4 w-4" /><span>Submit 18+ Video (Pro)</span></Link>
          <Link to="/" className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-xs font-bold text-white"><ArrowLeft className="h-4 w-4" /><span>Back to Main Stage</span></Link>
        </div>
      </div>
    </div>
  );
}