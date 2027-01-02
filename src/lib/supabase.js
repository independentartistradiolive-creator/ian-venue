export const SUPABASE_URL = '';
export const SUPABASE_KEY = '';
export function getBrowserId() { let id = localStorage.getItem("iar_browser_id"); if (!id) { id = "br_" + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("iar_browser_id", id); } return id; }
export function hasLocalVote(k) { try { return JSON.parse(localStorage.getItem("iar_voted_tracks") || "{}")[k] === true; } catch { return false; } }
export function setLocalVote(k) { try { const m = JSON.parse(localStorage.getItem("iar_voted_tracks") || "{}"); m[k] = true; localStorage.setItem("iar_voted_tracks", JSON.stringify(m)); } catch {} }
export async function fetchTrackFire(trackKey, altKey = "") {
  if (!SUPABASE_URL || !trackKey) return { count: 0, voted: false };
  try {
    const keys = altKey && altKey !== trackKey ? `in.(${encodeURIComponent(trackKey)},${encodeURIComponent(altKey)})` : `eq.${encodeURIComponent(trackKey)}`;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/iar_track_fire?track_key=${keys}&select=browser_id`, { cache: "no-store", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
    if (!res.ok) return { count: hasLocalVote(trackKey) ? 1 : 0, voted: hasLocalVote(trackKey) };
    const rows = await res.json();
    const bid = getBrowserId();
    const voted = rows.some((r) => r.browser_id === bid) || hasLocalVote(trackKey);
    return { count: voted ? Math.max(rows.length, 1) : rows.length, voted };
  } catch { return { count: hasLocalVote(trackKey) ? 1 : 0, voted: hasLocalVote(trackKey) }; }
}
export async function voteTrackFire(trackKey) {
  if (!SUPABASE_URL || !trackKey) return;
  setLocalVote(trackKey);
  try {
    await fetch(`${SUPABASE_URL}/rest/v1/iar_track_fire`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({ track_key: trackKey, browser_id: getBrowserId() }),
    });
  } catch {}
}
export async function fetchLiveShoutouts() {
  if (!SUPABASE_URL) return [];
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/iar_shoutouts?select=message&order=created_at.desc&limit=5`, { cache: "no-store", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
    return res.ok ? await res.json() : [];
  } catch { return []; }
}
export async function postLiveShoutout(name, message) {
  if (!SUPABASE_URL || !message.trim()) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/iar_shoutouts`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ message: message.trim().slice(0, 140) }),
    });
    return res.ok;
  } catch { return false; }
}
