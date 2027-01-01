import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ExternalLink, Music } from 'lucide-react';
import { pb, getFileUrl } from '../lib/pb';
import { useRadio } from '../context/RadioContext';

export default function ArtistProfilePage() {
  const { slug } = useParams();
  const { pauseRadioForMedia } = useRadio();
  const [artist, setArtist] = useState(null);
  const [releases, setReleases] = useState([]);

  useEffect(() => {
    pb.collection('artists').getFirstListItem(`slug = "${slug}"`)
      .then((rec) => {
        setArtist(rec);
        return pb.collection('releases').getFullList({ filter: `artist = "${rec.id}" && status = "approved"`, sort: '-created' });
      })
      .then(setReleases).catch(() => {});
  }, [slug]);

  if (!artist) return <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-white/60">Loading artist stage...</div>;

  const socials = artist.social_links || {};
  const payments = artist.payment_links || {};

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 pb-28 pt-6">
      <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0d1220]">
        <div className="h-44 w-full bg-gradient-to-r from-orange-500/30 to-sky-500/30 sm:h-60">
          {artist.banner && <img src={getFileUrl(artist, artist.banner)} alt="" className="h-full w-full object-cover" />}
        </div>
        <div className="p-6 sm:p-8">
          <div className="-mt-16 mb-4 flex flex-wrap items-end justify-between gap-4">
            <div className="h-24 w-24 overflow-hidden rounded-2xl border-4 border-[#0d1220] bg-black sm:h-28 sm:w-28">
              {artist.avatar && <img src={getFileUrl(artist, artist.avatar)} alt={artist.artist_name} className="h-full w-full object-cover" />}
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(payments).map(([label, url]) => url ? (
                <a key={label} href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-2 text-xs font-extrabold text-black">
                  <span>Support on {label}</span><ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null)}
            </div>
          </div>
          <h1 className="text-2xl font-black text-white sm:text-3xl">{artist.artist_name}</h1>
          {artist.announcement && <div className="mt-3 rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-2.5 text-xs text-sky-200">{artist.announcement}</div>}
          <p className="mt-3 whitespace-pre-line text-sm text-white/75">{artist.bio}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {Object.entries(socials).map(([platform, url]) => url ? (
              <a key={platform} href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/85 hover:bg-white/10">
                <span>{platform}</span><ExternalLink className="h-3 w-3" />
              </a>
            ) : null)}
          </div>
        </div>
      </div>
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-black text-white"><Music className="h-5 w-5 text-orange-400" /><span>Releases &amp; Tracks</span></h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {releases.map((rel) => (
            <div key={rel.id} className="space-y-3 rounded-2xl border border-white/10 bg-[#0d1220] p-4">
              <div className="font-bold text-white">{rel.title}</div>
              {rel.audio_file && <audio controls onPlay={pauseRadioForMedia} src={getFileUrl(rel, rel.audio_file)} className="w-full" />}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
