export const SUPABASE_URL = '';
export const SUPABASE_KEY = '';

export function getBrowserId() {
  let id = localStorage.getItem('iar_browser_id');
  if (!id) {
    id = 'br_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('iar_browser_id', id);
  }
  return id;
}

export async function fetchTrackFire(trackKey) {
  if (!SUPABASE_URL || !trackKey) return { count: 0, voted: false };
  try {
    const res = await fetch($SUPABASE_URL/rest/v1/iar_track_fire?track_key=eq.&select=browser_id, {
      cache: 'no-store',
      headers: { apikey: SUPABASE_KEY, Authorization: Bearer  },
    });
    if (!res.ok) return { count: 0, voted: false };
    const rows = await res.json();
    const bid = getBrowserId();
    const voted = rows.some((r) => r.browser_id === bid);
    return { count: voted ? Math.max(rows.length, 1) : rows.length, voted };
  } catch { return { count: 0, voted: false }; }
}

export async function voteTrackFire(trackKey) {
  if (!SUPABASE_URL || !trackKey) return;
  try {
    await fetch($SUPABASE_URL/rest/v1/iar_track_fire, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, Authorization: Bearer , 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify({ track_key: trackKey, browser_id: getBrowserId() }),
    });
  } catch {}
}

export async function fetchLiveShoutouts() {
  if (!SUPABASE_URL) return [];
  try {
    const res = await fetch($SUPABASE_URL/rest/v1/iar_shoutouts?select=*&order=created_at.desc&limit=15, {
      cache: 'no-store',
      headers: { apikey: SUPABASE_KEY, Authorization: Bearer  },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch { return []; }
}