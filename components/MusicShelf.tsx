"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { BookOpen, Download, Music2, Pencil, Play, Trash2 } from 'lucide-react';
import { cleanSongHits, MAX_SHELF_SONGS, readShelf, SHELF_KEY, songTitle, writeShelf, type SavedSong } from '@/lib/music-shelf';
import type { SongHit } from '@/lib/music';
import { downloadSong } from '@/lib/music-audio';
type Shelf = { songs:SavedSong[]; ready:boolean; error:string; add:(title:string,hits:SongHit[])=>boolean; rename:(id:string,title:string)=>boolean; remove:(id:string)=>void; undo:()=>void; canUndo:boolean };
const Context=createContext<Shelf|null>(null);
export function MusicShelfProvider({children}:{children:ReactNode}) {
 const [songs,setSongs]=useState<SavedSong[]>([]); const current=useRef<SavedSong[]>([]);
 const [ready,setReady]=useState(false); const [error,setError]=useState(''); const [removed,setRemoved]=useState<SavedSong|null>(null);
 const blocked=useRef(false);
 useEffect(()=>{
  try { const saved=readShelf(localStorage.getItem(SHELF_KEY)); current.current=saved;setSongs(saved); }
  catch { blocked.current=true;setError('This device’s shelf could not be opened. Your existing data has been left untouched. You can still download WAV files.'); }
  setReady(true);
  const changed=(event:StorageEvent)=>{if(event.key!==SHELF_KEY && event.key!==null)return;try {const next=readShelf(localStorage.getItem(SHELF_KEY)); current.current=next;setSongs(next);setRemoved(null);}catch{blocked.current=true;setError('The shelf changed in another tab and could not be read. Reload before saving.');}};
  window.addEventListener('storage',changed);return()=>window.removeEventListener('storage',changed);
 },[]);
 function persist(next:SavedSong[]) {
  if(!ready || blocked.current)return false;
  try {localStorage.setItem(SHELF_KEY,writeShelf(next));current.current=next;setSongs(next);setError('');return true;}
  catch {setError('This browser could not save the shelf. Storage may be full or unavailable. Download your song as a WAV to keep it.');return false;}
 }
 function add(title:string,hits:SongHit[]) {
  try {if(current.current.length>=MAX_SHELF_SONGS)throw new Error('Your shelf has 20 songs. Remove one before saving another.');
   return persist([{id:crypto.randomUUID(),title:songTitle(title),createdAt:new Date().toISOString(),hits:cleanSongHits(hits)},...current.current]);
  }catch(e){setError(e instanceof Error?e.message:'Could not save that song.');return false;}
 }
 function rename(id:string,title:string) {try {const name=songTitle(title);return persist(current.current.map(song=>song.id===id?{...song,title:name}:song));}catch(e){setError(e instanceof Error?e.message:'Choose a song name.');return false;}}
 function remove(id:string) {const song=current.current.find(s=>s.id===id);if(song && persist(current.current.filter(s=>s.id!==id)))setRemoved(song);}
 function undo(){if(removed && current.current.length<MAX_SHELF_SONGS && persist([removed,...current.current]))setRemoved(null);}
 return <Context.Provider value={{songs,ready,error,add,rename,remove,undo,canUndo:!!removed}}>{children}</Context.Provider>;
}
function useShelf(){const value=useContext(Context);if(!value)throw new Error('Music shelf provider missing');return value;}
export function KeepSong({hits,defaultTitle='My little song',disabled=false}:{hits:SongHit[];defaultTitle?:string;disabled?:boolean}) {
 const shelf=useShelf();const [name,setName]=useState(defaultTitle);const [saved,setSaved]=useState(false);
 const fingerprint=JSON.stringify(hits);
 useEffect(()=>{setSaved(false);},[fingerprint]);
 useEffect(()=>{setName(defaultTitle);setSaved(false);},[defaultTitle]);
 return <form className="mt-4 flex flex-wrap items-end gap-3 rounded-2xl border border-violet-200 bg-violet-50 p-4" onSubmit={e=>{e.preventDefault();setSaved(shelf.add(name,hits));}}>
  <label className="min-w-0 flex-1 text-sm font-semibold">Name your song<input aria-label="Song name" maxLength={60} value={name} onChange={e=>{setName(e.target.value);setSaved(false);}} className="mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-violet-200 bg-white px-3 text-base font-normal" /></label>
  <button disabled={disabled || !hits.length || !shelf.ready || saved} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-violet-700 px-5 py-3 font-display font-semibold text-white disabled:opacity-45"><BookOpen size={18}/>{saved?'On your shelf!':'Keep on my shelf'}</button>
  <p className="w-full text-xs text-muted" role="status">{saved?'Saved on this device. Find it in My Music Shelf—even after a refresh.':shelf.error || 'Saved only in this browser. No account needed.'}</p>
 </form>;
}
export function MusicShelfPanel({onOpen,onPlay,onStop,playingId}:{onOpen:(song:SavedSong)=>void;onPlay:(song:SavedSong)=>void;onStop:()=>void;playingId:string|null}) {
 const shelf=useShelf();const [editing,setEditing]=useState<string|null>(null);const [name,setName]=useState('');const [notice,setNotice]=useState('');const [downloading,setDownloading]=useState<string|null>(null);
 async function download(song:SavedSong){setDownloading(song.id);try{await downloadSong(song.hits,'sades-world-saved-song.wav');setNotice('Your WAV is ready in downloads.');}catch{setNotice('Download could not start. Try another browser with a grown-up.');}finally{setDownloading(null);}}
 return <section id="music-shelf" className="mt-8 rounded-[2rem] border border-violet-200 bg-white p-5 shadow-soft sm:p-8" aria-labelledby="music-shelf-title">
  <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 id="music-shelf-title" className="flex items-center gap-2 text-2xl font-semibold"><BookOpen className="text-violet-700"/>My Music Shelf</h2><p className="mt-2 text-sm text-muted">Little songs worth keeping. {shelf.songs.length} of 20 spaces filled.</p></div>{shelf.canUndo && <button onClick={shelf.undo} className="min-h-12 rounded-full border border-violet-200 px-4 font-semibold">Undo removal</button>}</div>
  <p className="mt-3 text-xs leading-relaxed text-muted">Songs stay in this browser on this device. Clearing site data removes them; private browsing may not keep them. Download a WAV for a lasting copy.</p>
  <p className="mt-3 text-sm text-violet-900" role="status">{shelf.error || notice}</p>
  {!shelf.ready?<p className="mt-5 text-muted">Opening your shelf…</p>:!shelf.songs.length?<div className="mt-5 rounded-2xl bg-ivory p-6 text-center"><Music2 className="mx-auto text-violet-600"/><p className="mt-2 font-display text-lg">Your first masterpiece belongs here.</p><p className="mt-1 text-sm text-muted">Record a song, finish a duet, or build a beat. Give it a name and tap Keep on my shelf.</p></div>:<ul className="mt-5 grid gap-4 md:grid-cols-2">{shelf.songs.map(song=><li key={song.id} className="min-w-0 rounded-2xl border border-charcoal/10 bg-cream p-4">
   {editing===song.id?<form onSubmit={e=>{e.preventDefault();if(shelf.rename(song.id,name))setEditing(null);}}><label className="text-sm font-semibold">New song name<input autoFocus maxLength={60} value={name} onChange={e=>setName(e.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-violet-200 bg-white px-3" /></label><div className="mt-2 flex gap-3"><button className="min-h-11 px-3 font-semibold text-violet-800">Save name</button><button type="button" onClick={()=>setEditing(null)} className="min-h-11 px-3">Cancel</button></div></form>:<h3 className="break-words text-xl font-semibold">{song.title}</h3>}
   <p className="mt-1 text-xs text-muted">{song.hits.length} sounds · {Math.ceil(song.hits.at(-1)!.time/1000)+2} seconds</p>
   <div className="mt-4 flex flex-wrap gap-2"><button onClick={()=>playingId===song.id?onStop():onPlay(song)} aria-label={`${playingId===song.id?'Stop':'Play'} ${song.title}`} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-sunflower px-4 font-semibold"><Play size={16}/>{playingId===song.id?'Stop':'Play'}</button><button onClick={()=>onOpen(song)} className="min-h-11 rounded-full border border-charcoal/15 px-4 text-sm font-semibold">Open song</button><button disabled={downloading!==null} onClick={()=>download(song)} aria-label={`Download ${song.title}`} className="min-h-11 rounded-full border border-charcoal/15 px-3 disabled:opacity-40"><Download size={18}/></button><button onClick={()=>{setEditing(song.id);setName(song.title);}} aria-label={`Rename ${song.title}`} className="min-h-11 rounded-full border border-charcoal/15 px-3"><Pencil size={18}/></button><button onClick={()=>{if(playingId===song.id)onStop();shelf.remove(song.id);}} aria-label={`Remove ${song.title} from shelf`} className="min-h-11 rounded-full border border-charcoal/15 px-3"><Trash2 size={18}/></button></div>
  </li>)}</ul>}
 </section>;
}
