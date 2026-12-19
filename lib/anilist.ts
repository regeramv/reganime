export type Anime = {id:number; title:{english:string|null;romaji:string;native:string|null};coverImage:{extraLarge:string;large:string};bannerImage:string|null;description:string|null;genres:string[];averageScore:number|null;seasonYear:number|null;season:string|null;format:string|null;status:string|null;episodes:number|null;duration:number|null;studios:{nodes:{name:string}[]};nextAiringEpisode:{episode:number;airingAt:number}|null;recommendations?:{nodes:{mediaRecommendation:Anime|null}[]};relations?:{nodes:Anime[]}};
export const fields = `id title { english romaji native } coverImage { extraLarge large } bannerImage description(asHtml:false) genres averageScore seasonYear season format status episodes duration studios(isMain:true){nodes{name}} nextAiringEpisode {episode airingAt}`;
export async function query<T>(q:string, variables:Record<string,unknown>={}):Promise<T>{
 const r=await fetch('https://graphql.anilist.co',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({query:q,variables})});
 if(!r.ok) throw new Error(`AniList is unavailable (${r.status}). Please try again later.`); const data=await r.json(); if(data.errors) throw new Error(data.errors[0]?.message || 'AniList request failed'); return data.data as T;
}
export const title=(a:Anime)=>a.title.english || a.title.romaji;
