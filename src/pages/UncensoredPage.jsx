import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Play, ShieldAlert, ArrowLeft, Sparkles } from 'lucide-react';
import { pb, getFileUrl } from '../lib/pb';
import { useRadio } from '../context/RadioContext';

export default function UncensoredPage() {
  const { pauseRadioForMedia } = useRadio();
  const [verified, setVerified] = useState(() => localStorage.getItem('iar_18_plus') === 'true');
  const [videos, setVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);
  const [fireMap, setFireMap] = useState({});

  useEffect(() => {
    pb.collection('videos')
      .getFullList({ filter: 'status = "approved"', expand: 'artist', sort: '-created' })
      .then((items) => {
        setVideos(items);
        if (items.length > 0) setActiveVideo(items[0]);
      })
      .catch(() => {});
  }, []);

  const confirmAge = () => {
    localStorage.setItem('iar_18_plus', 'true');
    setVerified(true);
  };

  const getEmbedUrl = (url) => {
    if (!url) return '';
    const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/]+)/);
    if (yt) return `https://youtube.com{yt[1]}?autoplay=1`;
    return url;
  };

  if (!verified) {
    return (
      <div className="mx-auto max-w-lg px-4 pb-28 pt-14">
        <div className="uncensored-glow rounded-3xl border border-red-500/40 bg-[#09060b] p-8 text-center">
          <ShieldAlert className="mx-auto h-12 w-12 text-red-500" />
          <h1 className="mt-4 text-2xl font-black text-white">🔞 IAR UNCENSORED (18+)</h1>
          <p className="mt-2 text-xs leading-relaxed text-white/70">
            This stage showcases raw, uncut independent music videos, explicit lyrics, and mature visual art. Confirm you are 18+ to enter.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button onClick={confirmAge} className="rounded-full bg-gradient-to-r from-red-600 to-rose-500 px-6 py-3 text-xs font-black uppercase tracking-wider text-white">
              I Am 18+ — Enter Stage
            </button>
            <Link to="/" className="rounded-full border border-white/20 px-6 py-3 text-xs font-bold text-white/80 hover:bg-white/10">
              Back to Main Stage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 pb-28 pt-6">
      <div className="uncensored-glow overflow-hidden rounded-3xl border border-red-500/40 bg-[#08050a] p-5 sm:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src="/iar-exclusive-shell-v2.png" alt="IAR Uncensored" className="h-12 w-24 rounded-xl border border-red-500/30 object-cover" />
            <div>
              <span className="rounded-full bg-red-600/25 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-red-300">🔞 Uncensored Rotation</span>
              <h1 className="text-xl font-black text-white sm:text-2xl">{activeVideo?.title || 'IAR Uncensored Video Showcase'}</h1>
              <p className="text-xs text-red-300">{activeVideo?.expand?.artist?.artist_name || 'Pro Independent Creators'}</p>
            </div>
          </div>
          {activeVideo && (
            <button
              onClick={() => setFireMap((m) => ({ ...m, [activeVideo.id]: (m[activeVideo.id] || 0) + 1 }))}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/50 bg-red-600/20 px-4 py-2 text-xs font-black text-red-200"
            >
              <Flame className="h-4 w-4 text-orange-400" />
              <span>{fireMap[activeVideo.id] || 0} FIRE</span>
            </button>
          )}
        </div>

        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-red-500/30 bg-black">
          {!activeVideo ? (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center">
              <p className="text-sm font-bold text-white/80">Uncensored Video Stage Ready</p>
              <p className="mt-1 max-w-md text-xs text-white/55">Pro artists can submit uncut music videos &amp; visualizers in the Artist Studio to air right here.</p>
            </div>
          ) : activeVideo.video_file ? (
            <video controls onPlay={pauseRadioForMedia} src={getFileUrl(activeVideo, activeVideo.video_file)} className="h-full w-full" />
          ) : (
            <iframe
              src={getEmbedUrl(activeVideo.external_video_url)}
              title={activeVideo.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              onLoad={pauseRadioForMedia}
              className="h-full w-full"
            />
          )}
        </div>

        {videos.length > 0 && (
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-white/60">
              <span>Uncensored Rotation</span>
              <span className="rounded-full bg-red-600/25 px-2.5 py-0.5 text-red-300">{videos.length} Videos</span>
            </div>
            <div className="space-y-2">
              {videos.map((vid, idx) => (
                <button
                  key={vid.id}
                  onClick={() => { pauseRadioForMedia(); setActiveVideo(vid); }}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs transition ${
                    activeVideo?.id === vid.id ? 'border-red-500 bg-red-600/20 text-white' : 'border-white/10 bg-black/40 text-white/75 hover:bg-white/5'
                  }`}
                >
                  <span className="font-bold">{idx + 1}. {vid.title}</span>
                  <span className="font-black text-red-400">{activeVideo?.id === vid.id ? 'PLAYING' : 'WATCH ▶'}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-white/10 pt-5">
          <Link to="/studio" className="inline-flex items-center gap-2 rounded-full border border-red-500/50 bg-red-600/20 px-5 py-2.5 text-xs font-black text-red-200 hover:bg-red-600/30">
            <Sparkles className="h-4 w-4 text-orange-400" />
            <span>🔞 Submit 18+ Video (Pro Studio)</span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Main Stage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}