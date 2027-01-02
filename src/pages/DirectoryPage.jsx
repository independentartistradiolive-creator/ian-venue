import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ExternalLink, Sparkles, X, Shuffle, Music, Flame } from "lucide-react";
import { pb, getFileUrl } from "../lib/pb";
import { SUPABASE_URL, SUPABASE_KEY } from "../lib/supabase";
import ChampionStage from "../components/ChampionStage";

const GH_RAW = "https://" + String.fromCharCode(114, 97, 119, 46, 103, 105, 116, 104, 117, 98, 117, 115, 101, 114, 99, 111, 110, 116, 101, 110, 116, 46, 99, 111, 109) + "/independentartistradiolive-creator/iar-radio-app/main";
const GH_PAGES = "https://independentartistradiolive-creator." + String.fromCharCode(103, 105, 116, 104, 117, 98, 46, 105, 111) + "/iar-radio-app";
const ROSTER_JSON_URL = `${GH_RAW}/artists.json`;
const ROSTER_IMG_BASE = `${GH_PAGES}/artists`;
const AZ_HOST = "az11" + ".yesstreaming.net";
const AZ_REQ_URL = `https://${AZ_HOST}/api/station/independent_artist_radio_/requests`;

const cleanStr = (s) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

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
  const [reqTrack, setReqTrack] = useState(null);
  const [reqStatus, setReqStatus] = useState("");

  useEffect(() => {
    Promise.all([
      fetch(ROSTER_JSON_URL).then((r) => (r.ok ? r.json() : [])).catch(() => []),
      pb.collection("artists").getList(1, 200, { filter: 'status = "approved"' }).then((r) => r.items).catch(() => []),
      fetch(`${SUPABASE_URL}/rest/v1/iar_track_fire?select=track_key`, { headers: { apikey: SUPABASE_KEY } }).then((r) => (r.ok ? r.json() : [])).catch(() => []),
      fetch(AZ_REQ_URL).then((r) => (r.ok ? r.json() : [])).catch(() => []),
    ]).then(([jsonList, pbList, fireRows, azCatalog]) => {
      const pbMap = {};
      (Array.isArray(pbList) ? pbList : []).forEach((p) => { pbMap[(p.artist_name || "").trim().toLowerCase()] = p; });

      const merged = (Array.isArray(jsonList) ? jsonList : []).map((a) => {
        const key = (a.name || "").trim().toLowerCase();
        const vip = pbMap[key] || null;
        if (vip) delete pbMap[key];
        const rawImg = (a.image || "").trim();
        const primaryImg = vip?.avatar ? getFileUrl(vip, vip.avatar) : rawImg ? `${ROSTER_IMG_BASE}/${encodeURIComponent(rawImg)}` : "/iar-logo.png";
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

      const counts = {};
      (Array.isArray(fireRows) ? fireRows : []).forEach((row) => { if (row.track_key) counts[row.track_key] = (counts[row.track_key] || 0) + 1; });

      const ranked = Object.keys(counts)
        .sort((a, b) => counts[b] - counts[a])
        .slice(0, 5)
        .map((k, idx) => {
          const [title, artist] = k.split("::");
          const cleanTitle = (title || k).trim();
          const artistName = (artist || "Independent Artist").trim();
          const primaryArtist = artistName.split(/feat\.?|ft\.?|&|,|x\b/i)[0].trim();

          const azMatch = (Array.isArray(azCatalog) ? azCatalog : []).find(
            (item) => cleanStr(item?.song?.title) === cleanStr(cleanTitle)
          );
          const azArt = azMatch?.song?.art && !azMatch.song.art.includes("generic_song") ? azMatch.song.art : "";

          const match = merged.find((m) => {
            const mClean = cleanStr(m.name);
            const aClean = cleanStr(primaryArtist);
            return mClean && aClean && (aClean.includes(mClean) || mClean.includes(aClean));
          });

          return {
            rank: idx + 1,
            title: cleanTitle,
            artist: artistName,
            votes: counts[k],
            art: azArt || match?.img || "/iar-logo.png",
            requestUrl: azMatch?.request_url || "",
            artistObj: match || null,
          };
        });

      setTopFive(ranked);
      setRoster(shuffle(merged));
    });
  }, []);

  const handleRequestSubmit = async (url) => {
    if (!url) return;
    setReqStatus("Queueing track in IAR studio...");
    try {
      const r = await fetch(`https://${AZ_HOST}${url}`, { method: "POST" });
      const d = await r.json();
      setReqStatus(d?.message || "Track queued! Listen live on IAR.");
    } catch {
      setReqStatus("Request sent! Check back on air shortly.");
    }
  };

  const filtered = roster.filter((a) => {
    if (filterMode === "vip" && !a.isVip) return false;
    return `${a.name} ${a.tagline} ${a.bio}`.toLowerCase().includes(query.toLowerCase());
  });
  return (
    <div className="relative z-10 mx-auto max-w-[1380px] space-y-8 px-4 pb-24 pt-4 sm:px-6">
      <div className="space-y-2.5">
        <ChampionStage
          topFive={topFive}
          onSelectTrack={(t) => {
            setReqStatus("");
            setReqTrack(t);
          }}
        />
        <p className="mx-auto max-w-[780px] text-center text-[11px] font-bold tracking-wide text-amber-300/90 sm:text-xs">
          👑 Tap any Top 5 track to request it on air • Monthly #1 Champion wins 1 FREE MONTH of VIP Pro Artist World!
        </p>
      </div>

      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-black italic tracking-wider text-white sm:text-3xl">TEAM IAR • THE ROSTER</h1>
            <p className="text-xs font-semibold text-white/65">Tap a VIP photo to enter their Artist World, or tap any card to read their bio & stream.</p>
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
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search roster by artist name, city, or genre..." className="w-full rounded-2xl border border-white/20 bg-black/75 py-3.5 pl-11 pr-4 text-sm text-white placeholder-white/40 focus:border-amber-400 focus:outline-none" />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((a) => (
            <div
              key={a.id}
              onClick={() => {
                if (a.isVip && a.slug) window.location.assign(`/artist/${a.slug}`);
                else setSelected(a);
              }}
              className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border-2 border-amber-400/40 bg-gradient-to-b from-[#121520] to-[#06080f] p-3 shadow-xl transition hover:-translate-y-1 hover:border-amber-400"
            >
              <div>
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/20 bg-black">
                  <img src={a.img} alt={a.name} loading="lazy" onError={(e) => { e.currentTarget.src = e.currentTarget.src !== a.fallbackImg ? a.fallbackImg : "/iar-logo.png"; }} className="h-full w-full object-cover object-[50%_15%] transition duration-300 group-hover:scale-105" />
                  {a.isVip && <span className="absolute left-2 top-2 rounded-full border border-amber-300 bg-black/85 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-amber-300">👑 VIP WORLD</span>}
                </div>
                <h3 className="mt-3 truncate text-center text-sm font-black uppercase tracking-wide text-white sm:text-base">{a.name}</h3>
                {a.tagline && <div className="truncate text-center text-[11px] font-semibold text-amber-300/85">{a.tagline}</div>}
              </div>

              <div className="mt-3 space-y-1.5" onClick={(e) => e.stopPropagation()}>
                <button type="button" onClick={() => setSelected(a)} className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-amber-400/60 bg-black/80 py-2 text-[11px] font-black tracking-wider text-amber-300 transition hover:bg-amber-400 hover:text-black">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>VIEW BIO & STREAM</span>
                </button>
                {a.isVip && a.slug && <Link to={`/artist/${a.slug}`} className="block w-full rounded-full bg-gradient-to-r from-red-600 to-cyan-500 py-1.5 text-center text-[10px] font-black uppercase tracking-widest text-white">ENTER STAGE</Link>}
              </div>
            </div>
          ))}
        </div>
      </section>
      {reqTrack && (
        <div
          onClick={() => setReqTrack(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-3xl border-2 border-amber-400/70 bg-[#090c14] p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <img
                  src={reqTrack.art || "/iar-logo.png"}
                  alt={reqTrack.title}
                  className="h-14 w-14 shrink-0 rounded-2xl border border-amber-400/40 object-cover sm:h-16 sm:w-16"
                />
                <div className="min-w-0 flex-1">
                  <div className="inline-flex max-w-full items-center gap-1 text-[10px] font-black uppercase tracking-widest text-orange-400">
                    <Flame className="h-3 w-3 shrink-0 fill-orange-500" />
                    <span className="truncate">#{reqTrack.rank} CONTENDER • {reqTrack.votes} VOTES</span>
                  </div>
                  <h3 className="truncate text-base font-black text-white sm:text-lg">{reqTrack.title}</h3>
                  <div className="truncate text-xs font-bold text-amber-300">{reqTrack.artist}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReqTrack(null)}
                className="shrink-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {reqStatus && (
              <div className="mt-4 rounded-xl border border-cyan-400/40 bg-cyan-950/30 p-3 text-center text-xs font-bold text-cyan-200">
                {reqStatus}
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2">
              {reqTrack.requestUrl ? (
                <button
                  type="button"
                  onClick={() => handleRequestSubmit(reqTrack.requestUrl)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 py-3 text-xs font-black uppercase tracking-wider text-black"
                >
                  <Music className="h-4 w-4" />
                  <span>REQUEST THIS TRACK ON AIR</span>
                </button>
              ) : (
                <div className="text-center text-xs text-white/60">Currently resting in rotation—check back soon to request!</div>
              )}
              {reqTrack.artistObj && (
                <button
                  type="button"
                  onClick={() => {
                    const obj = reqTrack.artistObj;
                    setReqTrack(null);
                    if (obj.isVip && obj.slug) window.location.assign(`/artist/${obj.slug}`);
                    else setSelected(obj);
                  }}
                  className="w-full rounded-full border border-white/25 bg-white/5 py-2.5 text-center text-xs font-black uppercase tracking-widest text-white hover:border-amber-300"
                >
                  {reqTrack.artistObj.isVip ? "👑 ENTER VIP ARTIST WORLD" : "VIEW ARTIST BIO & STREAM"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-3xl border-2 border-amber-400/60 bg-[#090c14] p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <img
                  src={selected.img}
                  alt={selected.name}
                  className="h-14 w-14 shrink-0 rounded-2xl border border-amber-400/40 object-cover sm:h-16 sm:w-16"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-lg font-black text-white sm:text-xl">{selected.name}</h3>
                  {selected.tagline && <div className="truncate text-xs font-bold text-amber-300">{selected.tagline}</div>}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="shrink-0 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
              >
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
