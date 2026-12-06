import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanSongHits,readShelf,writeShelf,songTitle } from '../lib/music-shelf.ts';
const saved={id:'first-song',title:'My sunny song',createdAt:'2026-12-06T00:00:00.000Z',hits:[{sound:0,time:500,instrument:'bells'},{sound:8,time:500},{sound:4,time:1200,instrument:'synth'}]};
test('shelf round trip retains named music, instruments, simultaneous hits and relative timing',()=>{
 const next=readShelf(writeShelf([saved]));assert.equal(next[0].title,saved.title);assert.deepEqual(next[0].hits,[{sound:0,time:0,instrument:'bells'},{sound:8,time:0},{sound:4,time:700,instrument:'synth'}]);
 assert.deepEqual(readShelf(writeShelf(next)),next);assert.deepEqual(readShelf(null),[]);
});
test('shelf rejects corrupt or future-format data instead of overwriting it',()=>{
 for(const raw of ['oops','null','{}',JSON.stringify({version:2,songs:[]}),writeShelf([saved,saved]),writeShelf(Array.from({length:21},(_,i)=>({...saved,id:`id-${i}`})))]) assert.throws(()=>readShelf(raw));
});
test('untrusted saved songs cannot schedule unbounded playback or invalid synth voices',()=>{
 for(const hits of [[],[{sound:11,time:0}],[{sound:-1,time:0}],[{sound:0,time:Infinity}],[{sound:0,time:120001}],[{sound:0,time:0,instrument:'not-an-instrument'}],Array.from({length:513},()=>({sound:0,time:0}))])assert.throws(()=>cleanSongHits(hits));
 assert.throws(()=>songTitle('   '));assert.equal(songTitle('  Hello Sade  '),'Hello Sade');assert.equal(songTitle('a'.repeat(100)).length,60);
});
