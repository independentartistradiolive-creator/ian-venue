import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Flame, ArrowLeft, Play, Tv } from "lucide-react";
import { pb, getFileUrl } from "../lib/pb";
import { useRadio } from "../context/RadioContext";
const TALLY_URL = "https://" + "tally.so/r/q5GkGG";
export default function UncensoredPage() {
  const { pauseRadioForMedia } = useRadio();
  const [verified, setVerified] = useState(() => sessionStorage.getItem("iar_18_ok") === "1");
  const [videos, setVideos] = useState([]);
  const [activeVid, setActiveVid] = useState(null);
  useEffect(() => {
    pb.collection("videos").getList(1, 30, { filter: "is_uncensored = true", sort: "-created" }).then((r) => {
      setVideos(r.items);
      if (r.items.length > 0) setActiveVid(r.items[0]);
    }).catch(() => {});
  }, []);
  const enterUncensored = () => { sessionStorage.setItem("iar_18_ok", "1"); setVerified(true); pauseRadioForMedia(); };
  if (!verified) {
    return (
      <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-2xl items-center justify-center px-4 py-12">
        <div className="w-full rounded-3xl border border-red-500/45 bg-gradient-to-b from-[#1a0509] via-[#090408] to-black p-8 text-center shadow-[0_0_80px_rgba(220,38,38,0.3)] sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-500/60 bg-red-600/20 px-4 py-1 text-xs font-black tracking-widest text-red-200">🔞 18+ MATURE AUDIENCE</span>
          <h1 className="mt-5 text-3xl font-black tracking-wide text-white sm:text-5xl">IAR UNCENSORED</h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">This channel features explicit lyrics, provocative visuals, and uncut independent music videos intended strictly for viewers 18 years of age or older. <strong className="text-white">If mainstream won&apos;t show it, bring it to IAR.</strong></p>
          <div className="mt-7 flex flex-col items-center gap-3">
            <button type="button" onClick={enterUncensored} className="w-full max-w-md rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-500 px-8 py-4 text-sm font-black tracking-wider text-white shadow-[0_0_35px_rgba(239,68,68,0.85)] transition hover:scale-[1.02]">I AM 18+ — ENTER UNCENSORED</button>
            <Link to="/" className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-white/60 hover:text-white"><ArrowLeft className="h-3.5 w-3.5" /><span>Return to Main Stage</span></Link>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="relative z-10 mx-auto max-w-6xl space-y-8 px-4 pb-20 pt-4 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-500/40 bg-gradient-to-r from-red-950/60 via-black to-black p-4">
        <div className="flex items-center gap-3"><Flame className="h-6 w-6 text-red-500" /><div><h1 className="text-xl font-black tracking-wide text-white sm:text-2xl">IAR UNCENSORED (18+)</h1><p className="text-xs text-red-200/80">If mainstream won&apos;t show it, bring it to IAR.</p></div></div>
        <a href={TALLY_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-red-400/60 bg-red-600/20 px-4 py-2 text-xs font-black text-white hover:bg-red-600/40">+ SUBMIT UNCUT VIDEO</a>
      </div>
      {activeVid ? (
        <div className="overflow-hidden rounded-3xl border border-red-500/40 bg-black shadow-2xl">
          <video key={activeVid.id} controls autoPlay playsInline onPlay={pauseRadioForMedia} src={activeVid.video_file ? getFileUrl(activeVid, activeVid.video_file) : activeVid.external_video_url} className="aspect-video w-full bg-black" />
          <div className="flex items-center justify-between p-4"><div><h2 className="text-lg font-black text-white">{activeVid.title}</h2><div className="text-xs font-bold text-red-400">{activeVid.artist_name || "IAR Uncensored"}</div></div><span className="rounded-full bg-red-600/25 px-3 py-1 text-[10px] font-black text-red-200">18+ UNCUT</span></div>
        </div>
      ) : (
        <div className="rounded-3xl border border-red-500/30 bg-black/70 p-10 text-center space-y-3"><Tv className="mx-auto h-10 w-10 text-red-400" /><h2 className="text-xl font-black text-white">Uncut Visual Channel Ready</h2><p className="mx-auto max-w-md text-sm text-white/70">Upload your first 18+ uncut music video in your <Link to="/studio" className="font-bold text-red-400 underline">Artist Studio</Link> or submit via Tally to air it here.</p></div>
      )}
      {videos.length > 0 && (<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{videos.map((v) => (<button key={v.id} type="button" onClick={() => { setActiveVid(v); pauseRadioForMedia(); }} className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition ${activeVid?.id === v.id ? "border-red-500 bg-red-950/40" : "border-white/15 bg-black/70 hover:border-red-400/50"}`}><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-600/25 text-red-400"><Play className="h-5 w-5 fill-current" /></div><div className="min-w-0 flex-1"><div className="truncate text-sm font-black text-white">{v.title}</div><div className="truncate text-xs text-white/65">{v.artist_name || "IAR Uncensored"}</div></div></button>))}</div>)}
    </div>
  );
}
