import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Flame } from "lucide-react";
import ArenaConsole from "../components/ArenaConsole";
import { pb, getFileUrl } from "../lib/pb";
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export default function HomePage() {
  const [spotlights, setSpotlights] = useState([]);
  useEffect(() => { pb.collection("artists").getList(1, 24, { filter: "status = \"approved\"" }).then((r) => setSpotlights(shuffle(r.items).slice(0, 6))).catch(() => {}); }, []);
  const glows = ["border-red-500/60 from-red-950/75 via-black/90 to-black shadow-[0_0_30px_rgba(239,68,68,0.3)]", "border-cyan-400/60 from-cyan-950/75 via-black/90 to-black shadow-[0_0_30px_rgba(34,211,238,0.3)]", "border-amber-400/60 from-amber-950/75 via-black/90 to-black shadow-[0_0_30px_rgba(245,158,11,0.3)]"];
  return (
    <div className="relative z-10 mx-auto max-w-[1440px] space-y-10 px-4 pb-20 pt-2 sm:px-6">
      <ArenaConsole />
      <div className="mx-auto h-1 max-w-6xl rounded-full bg-gradient-to-r from-red-500/70 via-white/30 to-cyan-400/70 blur-[1px]" />
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5"><span className="h-5 w-1 rounded-full bg-red-500" /><h2 className="text-lg font-black italic tracking-wider text-white sm:text-xl">FEATURED ARTIST WORLDS</h2></div>
          <div className="flex items-center gap-4"><Link to="/uncensored" className="inline-flex items-center gap-1.5 rounded-full border border-red-500/50 bg-red-600/20 px-3.5 py-1 text-xs font-black text-red-200 hover:bg-red-600/30"><Flame className="h-3.5 w-3.5 text-red-400" /><span>IAR UNCENSORED (18+)</span></Link><Link to="/artists" className="inline-flex items-center gap-1 text-xs font-black tracking-wider text-white/85 hover:text-cyan-300"><span>EXPLORE ALL ARTISTS</span><ArrowRight className="h-3.5 w-3.5" /></Link></div>
        </div>
        {spotlights.length === 0 ? (<div className="rounded-2xl border border-white/15 bg-black/60 p-8 text-center text-sm text-white/70">Step into the <Link to="/studio" className="font-black text-orange-400 underline">Artist Studio</Link> to launch the first Featured Artist World!</div>) : (<div className="grid gap-4 md:grid-cols-3">{spotlights.map((a, idx) => (<Link key={a.id} to={`/artist/${a.slug}`} className={`group relative flex h-32 items-center justify-between overflow-hidden rounded-2xl border bg-gradient-to-r p-4 transition hover:-translate-y-1 ${glows[idx % 3]}`}><img src={a.avatar ? getFileUrl(a, a.avatar) : "/iar-logo.png"} alt={a.artist_name} className="h-24 w-24 shrink-0 rounded-xl border border-white/20 object-cover shadow-xl transition group-hover:scale-105" /><div className="ml-4 flex min-w-0 flex-1 flex-col items-end text-right"><h3 className="truncate text-lg font-black uppercase tracking-wide text-white">{a.artist_name}</h3><span className="mt-2 inline-flex items-center gap-1 rounded-full border border-white/30 bg-black/60 px-3.5 py-1 text-[10px] font-black tracking-widest text-white group-hover:border-cyan-300"><span>ARTIST WORLD</span><ArrowRight className="h-3 w-3" /></span></div></Link>))}</div>)}
      </section>
    </div>
  );
}
