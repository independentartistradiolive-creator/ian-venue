import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Crown, Flame, ExternalLink, Sparkles, X, Shuffle } from "lucide-react";
import { pb, getFileUrl } from "../lib/pb";
import { SUPABASE_URL, SUPABASE_KEY } from "../lib/supabase";

const GH_RAW = "https://" + String.fromCharCode(114, 97, 119, 46, 103, 105, 116, 104, 117, 98, 117, 115, 101, 114, 99, 111, 110, 116, 101, 110, 116, 46, 99, 111, 109) + "/independentartistradiolive-creator/iar-radio-app/main";
const GH_PAGES = "https://independentartistradiolive-creator." + String.fromCharCode(103, 105, 116, 104, 117, 98, 46, 105, 111) + "/iar-radio-app";
const ROSTER_JSON_URL = `${GH_RAW}/artists.json`;
const ROSTER_IMG_BASE = `${GH_PAGES}/artists`;

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function resolveStreamUrl(item) {
  const sp = "https://open." + String.fromCharCode(115, 112, 111, 116, 105, 102, 121, 46, 99, 111, 109);
  const yt = "https://www." + String.fromCharCode(121, 111, 117, 116, 117, 98, 101, 46, 99, 111, 109);
  const sc = "https://on." + String.fromCharCode(115, 111, 117, 110, 100, 99, 108, 111, 117, 100, 46, 99, 111, 109);
  if (item.stream_url) return item.stream_url;
  if (item.youtube_url) return item.youtube_url;
  if (item.youtube_handle) return `${yt}/${item.youtube_handle.replace(/^@?/, "@")}`;
  if (item.spotify_id) return `${sp}/artist/${item.spotify_id}`;
  if (item.spotify_track_id) return `${sp}/track/${item.spotify_track_id}`;
  if (item.spotify_episode) return `${sp}/episode/${item.spotify_episode}`;
  if (item.soundcloud_code) return `${sc}/${item.soundcloud_code}`;
  return "";
}

export default function DirectoryPage() {
  const [roster, setRoster] = useState([]);
  const [topFive, setTopFive] = useState([]);
  const [query, setQuery] = useState("");
  const [filterMode, setFilterMode] = useState("all");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch(ROSTER_JSON_URL).then((r) => (r.ok ? r.json() : [])).catch(() => []),
      pb.collection("artists").getList(1, 200, { filter: 'status = "approved"' }).then((r) => r.items).catch(() => []),
      fetch(`${SUPABASE_URL}/rest/v1/iar_track_fire?select=track_key`, { headers: { apikey: SUPABASE_KEY } }).then((r) => (r.ok ? r.json() : [])).catch(() => []),
    ]).then(([jsonList, pbList, fireRows]) => {
      const counts = {};
      (Array.isArray(fireRows) ? fireRows : []).forEach((row) => {
        if (row.track_key) counts[row.track_key] = (counts[row.track_key] || 0) + 1;
      });
      const ranked = Object.keys(counts)
        .sort((a, b) => counts[b] - counts[a])
        .slice(0, 5)
        .map((k, idx) => {
          const [title, artist] = k.split("::");
          return { rank: idx + 1, title: title || k, artist: artist || "Independent Artist", votes: counts[k] };
        });
      setTopFive(ranked);

      const pbMap = {};
      (Array.isArray(pbList) ? pbList : []).forEach((p) => {
        pbMap[(p.artist_name || "").trim().toLowerCase()] = p;
      });

      const merged = (Array.isArray(jsonList) ? jsonList : []).map((a) => {
        const key = (a.name || "").trim().toLowerCase();
        const vip = pbMap[key] || null;
        if (vip) delete pbMap[key];
        const rawImg = (a.image || "").trim();
        const primaryImg = vip?.avatar
          ? getFileUrl(vip, vip.avatar)
          : rawImg
          ? `${ROSTER_IMG_BASE}/${encodeURIComponent(rawImg)}`
          : "/iar-logo.png";
        const fallbackImg = rawImg ? `${ROSTER_IMG_BASE.replace("/artists", "")}/${encodeURIComponent(rawImg)}` : "/iar-logo.png";
        return {
          id: vip?.id || a.name,
          name: a.name,
          tagline: a.tagline || vip?.tagline || "",
          bio: a.bio || vip?.bio || "Official Independent Artist Radio roster artist.",
          img: primaryImg,
          fallbackImg,
          streamUrl: resolveStreamUrl(a),
          buttonLabel: a.button_label || `🎧 Stream ${a.name}`,
          slug: vip?.slug || "",
          isVip: !!vip,
        };
      });

      Object.values(pbMap).forEach((vip) => {
        merged.push({
          id: vip.id,
          name: vip.artist_name,
          tagline: vip.tagline || "",
          bio: vip.bio || "Official VIP Artist World on Independent Artist Radio.",
          img: vip.avatar ? getFileUrl(vip, vip.avatar) : "/iar-logo.png",
          fallbackImg: "/iar-logo.png",
          streamUrl: "",
          buttonLabel: "",
          slug: vip.slug,
          isVip: true,
        });
      });

      setRoster(shuffle(merged));
    });
  }, []);
  const filtered = roster.filter((a) => {
    if (filterMode === "vip" && !a.isVip) return false;
    return `${a.name} ${a.tagline} ${a.bio}`.toLowerCase().includes(query.toLowerCase());
  });

  const champ = topFive[0] || null;
  const contenders = topFive.slice(1, 5);

  return (
    <div className="relative z-10 mx-auto max-w-[1380px] space-y-8 px-4 pb-24 pt-4 sm:px-6">
      {champ && (
        <section className="overflow-hidden rounded-3xl border-2 border-amber-400/70 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.25),transparent_55%),linear-gradient(180deg,#0f111a_0%,#06080f_100%)] p-5 shadow-[0_0_50px_rgba(245,158,11,0.2)] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-400/25 pb-3">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-amber-300">
              <Crown className="h-4 w-4 text-amber-400" />
              <span>TEAM IAR • HEAVYWEIGHT CHAMPION OF THE MONTH</span>
            </div>
            <span className="rounded-full border border-red-500/50 bg-red-950/60 px-3 py-0.5 text-[10px] font-black uppercase tracking-widest text-red-200">
              LIVE FIRE VOTES
            </span>
          </div>

          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-300/40 bg-black/70 p-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="text-[10px] font-black uppercase tracking-[0.22em] text-amber-400">👑 REIGNING #1 CHAMPION</div>
              <h2 className="mt-0.5 text-2xl font-black text-white sm:text-3xl">{champ.title}</h2>
              <div className="text-sm font-bold text-cyan-300">{champ.artist}</div>
            </div>
            <div className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-amber-400 bg-gradient-to-r from-red-950 via-black to-amber-950 px-5 py-2 text-lg font-black text-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.5)]">
              <Flame className="h-5 w-5 text-orange-400" />
              <span>{champ.votes}</span>
            </div>
          </div>

          {contenders.length > 0 && (
            <div className="mt-4 space-y-2">
              <div className="text-[11px] font-black uppercase tracking-[0.24em] text-white/75">TOP FIVE CONTENDERS</div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {contenders.map((c) => (
                  <div key={c.rank} className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/80 px-4 py-3">
                    <div className="min-w-0">
                      <div className="text-[10px] font-black text-amber-400">#{c.rank} CONTENDER</div>
                      <div className="truncate text-sm font-black text-white">{c.title}</div>
                      <div className="truncate text-xs text-white/70">{c.artist}</div>
                    </div>
                    <div className="inline-flex shrink-0 items-center gap-1 rounded-full border border-red-500/50 bg-red-950/50 px-2.5 py-1 text-xs font-black text-white">
                      <Flame className="h-3.5 w-3.5 text-orange-400" />
                      <span>{c.votes}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-black italic tracking-wider text-white sm:text-3xl">TEAM IAR • THE ROSTER</h1>
            <p className="text-xs font-semibold text-white/65">Tap any artist card to read their story, stream their catalog, or enter their VIP stage.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setFilterMode("all")} className={`rounded-full px-4 py-1.5 text-xs font-black transition ${filterMode === "all" ? "bg-amber-400 text-black" : "border border-white/20 bg-black/60 text-white"}`}>
              ALL ARTISTS ({roster.length})
            </button>
            <button type="button" onClick={() => setFilterMode("vip")} className={`rounded-full px-4 py-1.5 text-xs font-black transition ${filterMode === "vip" ? "bg-red-600 text-white" : "border border-white/20 bg-black/60 text-white"}`}>
              👑 VIP WORLDS
            </button>
            <button type="button" onClick={() => setRoster((r) => shuffle(r))} className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-950/30 px-3.5 py-1.5 text-xs font-black text-cyan-200 hover:bg-cyan-950/60">
              <Shuffle className="h-3.5 w-3.5" />
              <span>SHUFFLE</span>
            </button>
          </div>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roster by artist name, city, or genre..."
            className="w-full rounded-2xl border border-white/20 bg-black/75 py-3.5 pl-11 pr-4 text-sm text-white placeholder-white/40 focus:border-amber-400 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((a) => (
            <div key={a.id} className="group flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-amber-400/40 bg-gradient-to-b from-[#121520] to-[#06080f] p-3 shadow-xl transition hover:-translate-y-1 hover:border-amber-400">
              <div>
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/20 bg-black">
                  <img
                    src={a.img}
                    alt={a.name}
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.src !== a.fallbackImg) e.currentTarget.src = a.fallbackImg;
                      else e.currentTarget.src = "/iar-logo.png";
                    }}
                        className="h-full w-full object-cover object-[50%_15%] transition duration-300 group-hover:scale-105"

                  />
                  {a.isVip && (
                    <span className="absolute left-2 top-2 rounded-full border border-amber-300 bg-black/85 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-amber-300">
                      👑 VIP WORLD
                    </span>
                  )}
                </div>
                <h3 className="mt-3 truncate text-center text-sm font-black uppercase tracking-wide text-white sm:text-base">{a.name}</h3>
                {a.tagline && <div className="truncate text-center text-[11px] font-semibold text-amber-300/85">{a.tagline}</div>}
              </div>

              <div className="mt-3 space-y-1.5">
                <button
                  type="button"
                  onClick={() => setSelected(a)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-amber-400/60 bg-black/80 py-2 text-[11px] font-black tracking-wider text-amber-300 transition hover:bg-amber-400 hover:text-black"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>VIEW BIO & STREAM</span>
                </button>
                {a.isVip && a.slug && (
                  <Link
                    to={`/artist/${a.slug}`}
                    className="block w-full rounded-full bg-gradient-to-r from-red-600 to-cyan-500 py-1.5 text-center text-[10px] font-black uppercase tracking-widest text-white"
                  >
                    ENTER STAGE
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl border-2 border-amber-400/60 bg-[#090c14] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <img src={selected.img} alt={selected.name} className="h-16 w-16 rounded-2xl border border-amber-400/40 object-cover" />
                <div>
                  <h3 className="text-xl font-black text-white">{selected.name}</h3>
                  {selected.tagline && <div className="text-xs font-bold text-amber-300">{selected.tagline}</div>}
                </div>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 max-h-56 overflow-y-auto whitespace-pre-line text-sm leading-relaxed text-white/85">{selected.bio}</p>
            <div className="mt-5 flex flex-col gap-2">
              {selected.streamUrl && (
                <a
                  href={selected.streamUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 py-3 text-xs font-black uppercase tracking-wider text-black"
                >
                  <span>{selected.buttonLabel || `Stream ${selected.name}`}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {selected.isVip && selected.slug && (
                <Link
                  to={`/artist/${selected.slug}`}
                  onClick={() => setSelected(null)}
                  className="w-full rounded-full border border-cyan-400/50 bg-cyan-950/40 py-2.5 text-center text-xs font-black uppercase tracking-widest text-cyan-200"
                >
                  👑 ENTER VIP ARTIST WORLD
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
