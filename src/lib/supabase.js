export const SUPABASE_URL = "https://" + "bskpdhvspxovetrlhymh." + String.fromCharCode(115, 117, 112, 97, 98, 97, 115, 101, 46, 99, 111);
export const SUPABASE_KEY = "sb_publishable_BtCCNVFbV1VykuL_kkEPJw_4lMlXuCC";

export function getBrowserId() {
  let id = localStorage.getItem("iar_uuid");
  if (!id || id.length !== 36) {
    id = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
    localStorage.setItem("iar_uuid", id);
  }
  return id;
}

export function hasLocalVote(k) {
  try { return !!JSON.parse(localStorage.getItem("iar_voted_tracks") || "{}")[k]; } catch { return false; }
}

export function setLocalVote(k) {
  try { const v = JSON.parse(localStorage.getItem("iar_voted_tracks") || "{}"); v[k] = true; localStorage.setItem("iar_voted_tracks", JSON.stringify(v)); } catch {}
}

export async function fetchTrackFire(trackKey) {
  if (!trackKey) return { count: 0, voted: false };
  const lv = hasLocalVote(trackKey);
  try {
    const parts = trackKey.split("::");
    const baseTitle = (parts[0] || "").split("/")[0].split("(")[0].trim();
    const altKey = parts.length === 2 ? `${parts[1]}::${parts[0]}` : trackKey;
    const filter = baseTitle.length > 3 ? `or=(track_key.eq.${encodeURIComponent(trackKey)},track_key.eq.${encodeURIComponent(altKey)},track_key.ilike.${encodeURIComponent(baseTitle + "%")})` : `eq.${encodeURIComponent(trackKey)}`;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/iar_track_fire?${filter}&select=browser_id`, { cache: "no-store", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
    if (!res.ok) return { count: lv ? 1 : 0, voted: lv };
    const rows = await res.json();
    const rc = Array.isArray(rows) ? rows.length : 0;
    const bid = getBrowserId();
    const rv = Array.isArray(rows) && rows.some((r) => r.browser_id === bid);
    if (rv) setLocalVote(trackKey);
    const isVoted = lv || rv;
    return { count: isVoted ? Math.max(rc, 1) : rc, voted: isVoted };
  } catch { return { count: lv ? 1 : 0, voted: lv }; }
}
export async function voteTrackFire(trackKey) {
  if (!trackKey || hasLocalVote(trackKey)) return;
  setLocalVote(trackKey);
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/iar_track_fire`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({ track_key: trackKey, browser_id: getBrowserId() }),
    });
  } catch {}
}

export async function fetchTickerFeed() {
  const parts = [];
  try {
    const r1 = await fetch(`${SUPABASE_URL}/rest/v1/iar_track_fire?select=track_key`, { cache: "no-store", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
    if (r1.ok) {
      const rows = await r1.json();
      if (Array.isArray(rows) && rows.length) {
        const c = {};
        rows.forEach((x) => { if (x.track_key) c[x.track_key] = (c[x.track_key] || 0) + 1; });
        const top = Object.keys(c).sort((a, b) => c[b] - c[a])[0];
        if (top) { const p = top.split("::"); parts.push(`👑 #1 LEADER: ${p[1] || ""} - ${p[0] || ""} (🔥 ${c[top]})`); }
      }
    }
    const r2 = await fetch(`${SUPABASE_URL}/rest/v1/iar_shoutouts?select=*&order=created_at.desc&limit=50`, { cache: "no-store", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
    if (r2.ok) {
      const srows = await r2.json();
      if (Array.isArray(srows)) {
        const seen = new Set();
        srows.forEach((s) => {
          const body = (s.message || s.shoutout || s.text || "").trim();
          const who = (s.name || s.artist || s.sender || "").trim();
          const full = who && body && !body.toLowerCase().includes(who.toLowerCase()) ? `${who}: ${body}` : body;
          const k = full.toLowerCase();
          if (full && !seen.has(k)) { seen.add(k); parts.push(`💬 ${full.toUpperCase()}`); }
        });
      }
    }
  } catch {}
  return parts;
}

export async function postLiveShoutout(name, message) {
  const msg = (message || "").trim();
  const who = (name || "").trim();
  if (msg.length < 2) return false;
  const combined = who ? `${who}: ${msg}` : msg;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/iar_shoutouts`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ message: combined.slice(0, 140) }),
    });
    return res.ok;
  } catch { return false; }
}
