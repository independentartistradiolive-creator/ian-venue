import PocketBase from 'pocketbase';
export const PB_URL = 'https://api.independentartistradio.com';
export const R2_PUBLIC_URL = 'https://media.independentartistradio.com';
export const AZURACAST_STREAM_URL = 'https://az11.yesstreaming.net/listen/independent_artist_radio_/radio.mp3';
export const AZURACAST_NOWPLAYING_API = 'https://az11.yesstreaming.net/api/nowplaying/independent_artist_radio_';
export const pb = new PocketBase(PB_URL);
pb.autoCancellation(false);
export function getFileUrl(record, filename, thumb = '') {
  if (!record || !filename) return '';
  return pb.files.getURL(record, filename, thumb ? { thumb } : {});
}