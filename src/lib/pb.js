import PocketBase from 'pocketbase';

const PB_SUB = 'api';
const PB_DOM = 'independentartistradio.com';
export const PB_URL = `https://${PB_SUB}.${PB_DOM}`;
export const pb = new PocketBase(PB_URL);

const AZ_HOST = 'az11.yesstreaming.net';
const STATION = 'independent_artist_radio_';
export const AZURACAST_NOWPLAYING_API = `https://${AZ_HOST}/api/nowplaying/${STATION}`;
export const AZURACAST_STREAM_URL = `https://${AZ_HOST}/listen/${STATION}/radio.mp3`;

export function getFileUrl(record, filename) {
  if (!record || !filename) return '';
  return `${PB_URL}/api/files/${record.collectionId}/${record.id}/${filename}`;
}
