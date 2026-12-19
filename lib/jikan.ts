import {query} from './anilist';

export type JikanFallback = {
  title:string;
  url:string;
  streaming:{name:string;url:string}[];
};

type JikanResponse = {
  data?: {
    title?:string|null;
    title_english?:string|null;
    title_romaji?:string|null;
    url?:string|null;
    streaming?:{name?:string|null;url?:string|null}[]|null;
  };
};

async function fetchJikan(malId:number):Promise<JikanResponse>{
 const endpoints=[`https://api.jikan.moe/v4/anime/${malId}/full`,`https://api.jikan.moe/v4/anime/${malId}`];
 let lastStatus='unknown';
 for(const endpoint of endpoints){
  try{
   const response=await fetch(endpoint,{headers:{Accept:'application/json'}});
   lastStatus=String(response.status);
   if(response.ok){const payload=await response.json() as JikanResponse;if(payload.data)return payload}
  }catch{lastStatus='network error'}
 }
 throw new Error(`Jikan is unavailable (${lastStatus}).`);
}

/**
 * Jikan is a metadata API, not a video host. Resolve the MAL id from AniList,
 * then return official streaming links for the player fallback UI.
 */
export async function getJikanFallback(anilistId:number):Promise<JikanFallback>{
 const result=await query<{Media:{idMal:number|null}}>(
  'query($id:Int){Media(id:$id,type:ANIME,isAdult:false){idMal}}',
  {id:anilistId},
 );
 const malId=result.Media.idMal;
 if(!malId)throw new Error('No MyAnimeList ID is available for this title.');
 const payload=await fetchJikan(malId);
 const data=payload.data;
 if(!data)throw new Error('Jikan returned no anime details.');
 const streaming=Array.isArray(data.streaming)?data.streaming.flatMap(link=>{
  if(!link.name||!link.url)return [];
  try{return new URL(link.url).protocol==='https:'?[{name:link.name,url:link.url}]:[]}catch{return []}
 }):[];
 return {
  title:data.title_english||data.title_romaji||data.title||'Anime',
  url:data.url||`https://myanimelist.net/anime/${malId}`,
  streaming,
 };
}
