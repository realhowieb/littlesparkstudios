import type { SongHit } from './music.ts';
export const SHELF_KEY = 'littlespark:music-shelf:v1';
export const MAX_SHELF_SONGS = 20;
export type SavedSong = { id: string; title: string; createdAt: string; hits: SongHit[] };
const instruments = ['piano','bells','xylophone','synth'];
export function cleanSongHits(value: unknown): SongHit[] {
  if (!Array.isArray(value) || !value.length || value.length > 512) throw new Error('Choose a song with 1–512 sounds.');
  const hits = value.map(hit => {
    if (!hit || typeof hit !== 'object' || !Number.isInteger(hit.sound) || hit.sound < 0 || hit.sound > 10 || !Number.isFinite(hit.time) || hit.time < 0 || hit.time > 120000 || (hit.instrument !== undefined && !instruments.includes(hit.instrument))) throw new Error('This song has invalid sounds.');
    return { sound: hit.sound, time: hit.time, ...(hit.instrument ? {instrument:hit.instrument} : {}) } as SongHit;
  }).sort((a,b)=>a.time-b.time);
  const offset=hits[0].time;
  return hits.map(hit=>({...hit,time:hit.time-offset}));
}
export function songTitle(value: string) { const title=value.trim().slice(0,60); if (!title) throw new Error('Give your song a name first.'); return title; }
export function readShelf(raw: string | null): SavedSong[] {
  if (!raw) return [];
  const data=JSON.parse(raw);
  if (data.version!==1 || !Array.isArray(data.songs) || data.songs.length>MAX_SHELF_SONGS) throw new Error('The saved music shelf could not be opened.');
  const ids=new Set<string>();
  return data.songs.map((song: SavedSong) => {
    if (!song || typeof song.id!=='string' || !song.id || song.id.length>100 || ids.has(song.id) || typeof song.title!=='string' || typeof song.createdAt!=='string' || !Number.isFinite(Date.parse(song.createdAt))) throw new Error('A saved song could not be opened.');
    ids.add(song.id);
    return {id:song.id,title:songTitle(song.title),createdAt:song.createdAt,hits:cleanSongHits(song.hits)};
  });
}
export function writeShelf(songs: SavedSong[]) { return JSON.stringify({version:1,songs}); }
