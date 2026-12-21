// Server-side relay to public SearXNG instances. No paid API key is used.
// Public nodes are community-operated; availability/JSON support can change.
const INSTANCES = [
  "https://searx.foss.family",
  "https://search.mdosch.de/searxng",
  "https://metacat.online",
  "https://ooglester.com",
  "https://search.080609.xyz"
];
export default async function handler(req,res){
  res.setHeader("Cache-Control","s-maxage=45, stale-while-revalidate=120");
  if(req.method!=="GET")return res.status(405).json({error:"Method not allowed"});
  const q=String(req.query.q||"").trim().slice(0,200),type=String(req.query.type||"search");
  if(!q)return res.status(400).json({error:"Enter a search query."});
  if(!["search","images","videos"].includes(type))return res.status(400).json({error:"Unsupported search type."});
  const category=type==="images"?"images":type==="videos"?"videos":"general";
  const failures=[];
  for(const base of INSTANCES){
    try{
      const endpoint=`${base.replace(/\/$/,"")}/search?q=${encodeURIComponent(q)}&categories=${category}&format=json&pageno=1`;
      const response=await fetch(endpoint,{headers:{"Accept":"application/json"},signal:AbortSignal.timeout(6500)});
      if(!response.ok){failures.push(`${base}: HTTP ${response.status}`);continue;}
      const data=await response.json();
      let arr=type==="images"?(data.images||[]):(data.results||[]);
      if(type==="videos")arr=arr.filter(x=>/video|youtube|vimeo|dailymotion/i.test((x.category||"")+" "+(x.engine||"")+" "+(x.url||"")));
      arr=arr.slice(0,15).map(x=>({title:x.title||"Result",url:x.url||x.link||"",content:x.content||x.snippet||"",img_src:x.img_src||x.thumbnail||"",source:x.engine||x.source||""}));
      if(arr.length)return res.status(200).json({results:arr,provider:"SearXNG"});
      failures.push(`${base}: empty results`);
    }catch(e){failures.push(`${base}: ${e.name||"error"}`)}
  }
  return res.status(503).json({error:"All public SearXNG servers failed or blocked JSON. Public instances are unreliable; for consistent uptime, self-host SearXNG. "+failures.slice(0,3).join("; ")});
}
