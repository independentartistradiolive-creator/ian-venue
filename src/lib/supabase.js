export const SUPABASE_URL = '';
export const SUPABASE_KEY = '';
export function getBrowserId() { let id = localStorage.getItem('iar_browser_id'); if (!id) { id = 'br_' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('iar_browser_id', id); } return id; }
export async function fetchTrackFire(k) { if (!SUPABASE_URL || !k) return { count: 0, voted: false }; try { const r = await fetch(SUPABASE_URL + '/rest/v1/iar_track_fire?track_key=eq.' + encodeURIComponent(k) + '&select=browser_id', { cache: 'no-store', headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY } }); if (!r.ok) return { count: 0, voted: false }; const rows = await r.json(); const voted = rows.some((x) => x.browser_id === getBrowserId()); return { count: voted ? Math.max(rows.length, 1) : rows.length, voted }; } catch { return { count: 0, voted: false }; } }
export async function voteTrackFire(k) { if (!SUPABASE_URL || !k) return; try { await fetch(SUPABASE_URL + '/rest/v1/iar_track_fire', { method: 'POST', headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=minimal' }, body: JSON.stringify({ track_key: k, browser_id: getBrowserId() }) }); } catch {} }
export async function fetchLiveShoutouts() { if (!SUPABASE_URL) return []; try { const r = await fetch(SUPABASE_URL + '/rest/v1/iar_shoutouts?select=*&order=created_at.desc&limit=15', { cache: 'no-store', headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY } }); return r.ok ? await r.json() : []; } catch { return []; } }

export async function postLiveShoutout(name, message) {
  if (!SUPABASE_URL || !message.trim()) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/iar_shoutouts`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ name: (name || 'IAR Listener').trim().slice(0, 32), message: message.trim().slice(0, 140) }),
    });
    return res.ok;
  } catch { return false; }
}