'use client';

import {useEffect,useMemo,useState} from 'react';
import {ExternalLink,RotateCw} from 'lucide-react';
import {getJikanFallback,type JikanFallback} from '../lib/jikan';

const vidyOrigins=new Set(['https://www.vidy.st','https://vidy.st']);
function safeUrl(value:string){try{const url=new URL(value);return url.protocol==='https:'?url.toString():null}catch{return null}}

export default function VidyPlayer({id}:{id:string}){
 const animeId=Number(id);
 const valid=/^\d+$/.test(id)&&Number.isSafeInteger(animeId)&&animeId>0;
 const [attempt,setAttempt]=useState(0);
 const [failed,setFailed]=useState(false);
 const [ready,setReady]=useState(false);
 const [fallback,setFallback]=useState<JikanFallback|null>(null);
 const [fallbackLoading,setFallbackLoading]=useState(false);
 const [fallbackError,setFallbackError]=useState('');
 const src=useMemo(()=>valid?`https://www.vidy.st/anime/${animeId}/1?color=EE7397&episodeSelector=true&nextEpisode=true&autoplay=true`:'',[animeId,valid]);

 useEffect(()=>{
  if(!valid)return;
  setFailed(false);setReady(false);setFallback(null);setFallbackError('');setFallbackLoading(false);
  let active=true;
  const timer=window.setTimeout(()=>{if(active)setFailed(true)},12000);
  const onMessage=(event:MessageEvent)=>{
   if(!vidyOrigins.has(event.origin)||typeof event.data!=='string')return;
   try{
    const payload=JSON.parse(event.data) as {event?:string;type?:string};
    if(payload.event==='error'||payload.type==='ERROR'){setFailed(true);return}
    if(payload.event||payload.type){setReady(true);window.clearTimeout(timer)}
   }catch{}
  };
  window.addEventListener('message',onMessage);
  return()=>{active=false;window.clearTimeout(timer);window.removeEventListener('message',onMessage)};
 },[attempt,animeId,valid]);

 useEffect(()=>{
  if(!failed||!valid)return;
  let active=true;
  setFallbackLoading(true);setFallbackError('');
  getJikanFallback(animeId).then(data=>{if(active){setFallback(data);setFallbackLoading(false)}}).catch(error=>{if(active){setFallbackError(error instanceof Error?error.message:'Jikan is unavailable');setFallbackLoading(false)}});
  return()=>{active=false};
 },[attempt,animeId,failed,valid]);

 if(!valid)return <div className="playerempty"><h2>Invalid anime</h2><p>This watch link does not contain a valid AniList anime ID.</p></div>;
 const openVidy=<a className="playerlink" href={src} target="_blank" rel="noopener noreferrer">Open Vidy in a new tab <ExternalLink size={14}/></a>;
 const retry=()=>{setFailed(false);setReady(false);setFallback(null);setFallbackError('');setAttempt(value=>value+1)};
 const fallbackUrl=fallback?safeUrl(fallback.url):null;

 if(failed)return <div className="player-fallback" role="status">
  <div className="eyebrow">PLAYBACK FALLBACK</div>
  <h2>Vidy could not start playback.</h2>
  <p>Jikan is being checked for official watch options. Jikan provides metadata and links, not episode video files.</p>
  {fallbackLoading&&<p className="fallbackstatus">Loading Jikan options…</p>}
  {fallbackError&&<p className="fallbackstatus">{fallbackError} You can still open Vidy in a new tab.</p>}
  {fallback&&<div className="fallbackcontent">
   <strong>{fallback.title}</strong>
   {fallback.streaming.length>0?<div className="fallbacklinks">{fallback.streaming.flatMap(link=>{const url=safeUrl(link.url);return url?<a href={url} target="_blank" rel="noopener noreferrer" key={`${link.name}-${url}`}>Watch on {link.name} <ExternalLink size={13}/></a>:[]})}</div>:<p>No official streaming links were returned by Jikan.</p>}
   {fallbackUrl&&<a className="playerlink" href={fallbackUrl} target="_blank" rel="noopener noreferrer">View title on MyAnimeList <ExternalLink size={14}/></a>}
  </div>}
  <div className="fallbackactions">{openVidy}<button className="secondary" onClick={retry}><RotateCw size={15}/> Retry Vidy</button></div>
 </div>;

 return <>
  <div className="vidyplayer"><iframe key={`${src}-${attempt}`} src={src} title={`Vidy player for anime ${animeId}`} width="100%" height="100%" frameBorder="0" allowFullScreen allow="encrypted-media; autoplay *; fullscreen *" onError={()=>setFailed(true)}/></div>
  <div className="playerlinks">{openVidy}{!ready&&<span>Vidy is loading…</span>}</div>
 </>;
}
