import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { pb, getFileUrl } from '../lib/pb';

export default function DirectoryPage() {
  const [artists, setArtists] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    pb.collection('artists').getFullList({ filter: 'status = "approved"', sort: '-is_featured_spotlight,artist_name' })
      .then(setArtists).catch(() => {});
  }, []);

  const filtered = artists.filter((a) =>
    `${a.artist_name} ${a.bio || ''} ${(a.genres || []).join(' ')}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pb-28 pt-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">All Artists Directory</h1>
          <p className="text-xs text-white/60">Discover every approved creator across Independent Artist Radio</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-white/40" />
          <input type="text" placeholder="Search artists or genres..." value={query} onChange={(e) => setQuery(e.target.value)} className="w-full rounded-full border border-white/15 bg-white/5 py-2 pl-9 pr-4 text-sm text-white focus:border-sky-400 focus:outline-none" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((artist) => (
          <Link key={artist.id} to={`/artist/${artist.slug}`} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1220] hover:border-orange-400/50">
            <div className="aspect-square bg-white/5">
              {artist.avatar && <img src={getFileUrl(artist, artist.avatar)} alt={artist.artist_name} className="h-full w-full object-cover" />}
            </div>
            <div className="p-4">
              <div className="font-bold text-white">{artist.artist_name}</div>
              <div className="mt-1 line-clamp-2 text-xs text-white/60">{artist.bio}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
