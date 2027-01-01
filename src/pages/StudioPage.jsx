import React, { useEffect, useState } from 'react';
import { pb } from '../lib/pb';

export default function StudioPage() {
  const [user, setUser] = useState(pb.authStore.record);
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [artist, setArtist] = useState(null);
  const [artistName, setArtistName] = useState('');
  const [bio, setBio] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!user) return;
    pb.collection('artists').getFirstListItem(`user = "${user.id}"`).then((rec) => {
      setArtist(rec);
      setArtistName(rec.artist_name || '');
      setBio(rec.bio || '');
      setAnnouncement(rec.announcement || '');
    }).catch(() => {});
  }, [user]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      if (mode === 'register') {
        await pb.collection('users').create({ email, password, passwordConfirm: password, username: username || email.split('@')[0] });
      }
      const auth = await pb.collection('users').authWithPassword(email, password);
      setUser(auth.record);
    } catch (err) { setMsg(err?.message || 'Authentication failed'); }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const slug = artistName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      if (artist) {
        const updated = await pb.collection('artists').update(artist.id, { artist_name: artistName, bio, announcement });
        setArtist(updated);
        setMsg('Profile updated!');
      } else {
        const created = await pb.collection('artists').create({ user: user.id, slug: `${slug}-${Date.now().toString().slice(-4)}`, artist_name: artistName, bio, announcement });
        setArtist(created);
        setMsg('Artist page submitted! Approve it in your PocketBase dashboard to publish live.');
      }
    } catch (err) { setMsg(err?.message || 'Could not save profile'); }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 pb-28 pt-12">
        <div className="rounded-3xl border border-white/15 bg-[#0d1220] p-6 sm:p-8">
          <h1 className="text-2xl font-black text-white">{mode === 'login' ? 'Artist Studio Login' : 'Create Artist Account'}</h1>
          <p className="mt-1 text-xs text-white/60">Manage your own bio, releases, links, and Artist Spotlight card.</p>
          <form onSubmit={handleAuth} className="mt-6 space-y-4">
            {mode === 'register' && (
              <input type="text" placeholder="Stage / Artist Handle" value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white" />
            )}
            <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white" />
            <input type="password" placeholder="Password (min 8 chars)" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white" />
            {msg && <div className="text-xs text-red-400">{msg}</div>}
            <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-sky-400 py-3 text-sm font-extrabold text-black">
              {mode === 'login' ? 'Sign In to Studio' : 'Create Free Artist Account'}
            </button>
          </form>
          <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="mt-4 w-full text-center text-xs text-sky-400 hover:underline">
            {mode === 'login' ? 'Need an artist account? Register free' : 'Already have an account? Sign in'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 pb-28 pt-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-white">Artist Studio Dashboard</h1>
          <p className="text-xs text-white/60">Signed in as {user.email}</p>
        </div>
        <button onClick={() => { pb.authStore.clear(); setUser(null); setArtist(null); }} className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-bold text-white/80 hover:bg-white/10">
          Sign Out
        </button>
      </div>
      <form onSubmit={handleSaveProfile} className="space-y-4 rounded-3xl border border-white/15 bg-[#0d1220] p-6">
        <div>
          <label className="mb-1 block text-xs font-bold text-white/80">Artist / Band Name</label>
          <input type="text" value={artistName} onChange={(e) => setArtistName(e.target.value)} required className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-white/80">Artist Bio</label>
          <textarea rows="4" value={bio} onChange={(e) => setBio(e.target.value)} className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-white/80">Stage Announcement Banner</label>
          <input type="text" placeholder="New single dropping Friday..." value={announcement} onChange={(e) => setAnnouncement(e.target.value)} className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-2.5 text-sm text-white" />
        </div>
        {msg && <div className="text-xs font-semibold text-sky-300">{msg}</div>}
        <button type="submit" className="rounded-full bg-gradient-to-r from-orange-500 to-sky-400 px-6 py-3 text-sm font-extrabold text-black">
          Save Artist Page
        </button>
      </form>
    </div>
  );
}
