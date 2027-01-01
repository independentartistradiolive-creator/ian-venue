import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Radio, Sparkles, Music, Disc3, Calendar, ArrowRight } from 'lucide-react';
import { useRadio } from '../context/RadioContext';
import { pb, getFileUrl } from '../lib/pb';

export default function HomePage() {
  const { isPlaying, togglePlay, nowPlaying } = useRadio();
  const [spotlights, setSpotlights] = useState([]);
  const [releases, setReleases] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    pb.collection('artists').getList(1, 8, { filter: 'status = "approved"', sort: '-is_featured_spotlight,-created' })
      .then((res) => setSpotlights(res.items)).catch(() => {});
    pb.collection('releases').getList(1, 6, { filter: 'status = "approved"', expand: 'artist', sort: '-created' })
      .then((res) => setReleases(res.items)).catch(() => {});
    pb.collection('events').getList(1, 4, { expand: 'artist', sort: 'event_date' })
      .then((res) => setEvents(res.items)).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pb-28 pt-8">
      <section className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#121728] via-[#0b0f1b] to-[#13192b] p-6 shadow-2xl sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-300">
              <Radio className="h-3.5 w-3.5 animate-pulse" /> Independent Artist Radio • 24/7 Main Stage
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              A Global Community. <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-sky-400 bg-clip-text text-transparent">A Shared Frequency.</span>
            </h1>
            <p className="max-w-xl text-sm text-white/75 sm:text-base">
              Stream 24/7 independent music worldwide, explore artist spotlights, discover new releases, and launch your own artist stage.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={togglePlay} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-sky-400 px-6 py-3 text-sm font-extrabold text-black">
                {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
                <span>{isPlaying ? 'Pause Live Stage' : 'Tune In Live 24/7'}</span>
              </button>
              <Link to="/studio" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
                <Sparkles className="h-4 w-4 text-sky-400" />
                <span>Launch Artist Page</span>
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-black/45 p-5 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between text-xs font-bold uppercase text-sky-300">
              <span>On Air Right Now</span>
              <span className="text-orange-400">IAR Live</span>
            </div>
            <div className="flex items-center gap-4">
              {nowPlaying.art ? (
                <img src={nowPlaying.art} alt={nowPlaying.title} className="h-20 w-20 rounded-xl object-cover" />
              ) : (
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-white/5">
                  <Disc3 className="h-9 w-9 text-orange-400" />
                </div>
              )}
              <div className="min-w-0">
                <div className="truncate text-lg font-extrabold text-white">{nowPlaying.title}</div>
                <div className="truncate text-sm text-sky-300">{nowPlaying.artist}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-black text-white">Artist Spotlights</h2>
          <Link to="/artists" className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:underline">
            <span>View All Artists</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        {spotlights.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-white/60">
            Create your first artist profile in the <Link to="/studio" className="font-bold text-orange-400 underline">Artist Studio</Link>!
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {spotlights.map((artist) => (
              <Link key={artist.id} to={`/artist/${artist.slug}`} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1220] hover:border-sky-400/50">
                <div className="aspect-square w-full bg-white/5">
                  {artist.avatar ? (
                    <img src={getFileUrl(artist, artist.avatar)} alt={artist.artist_name} className="h-full w-full object-cover" />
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
          {releases.map((rel) => (
            <div key={rel.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0d1220] p-3.5">
              <div>
                <div className="font-bold text-white">{rel.title}</div>
                <div className="text-xs text-sky-300">{rel.expand?.artist?.artist_name || 'Independent Artist'}</div>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs">{rel.release_type || 'Single'}</span>
            </div>
          ))}
        </div>
        <div className="space-y-3 lg:col-span-5">
          <h2 className="flex items-center gap-2 text-xl font-black text-white"><Calendar className="h-5 w-5 text-sky-400" /><span>Upcoming Events</span></h2>
          {events.map((ev) => (
            <div key={ev.id} className="rounded-xl border border-white/10 bg-[#0d1220] p-3.5">
              <div className="text-xs font-bold text-orange-400">{new Date(ev.event_date).toLocaleDateString()}</div>
              <div className="font-bold text-white">{ev.title}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
