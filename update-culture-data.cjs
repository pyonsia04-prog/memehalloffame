/* Refresh public Wikimedia pageview statistics for the static site. */
const fs=require('node:fs');
const file='culture-data.js',prefix='globalThis.MemeCultureData=';
const raw=fs.readFileSync(file,'utf8').trim();
if(!raw.startsWith(prefix))throw Error('Unexpected culture data format');
const data=JSON.parse(raw.slice(prefix.length).replace(/;$/,''));
const day=86400000,now=new Date(),utcDay=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()));
const iso=d=>d.toISOString().slice(0,10).replaceAll('-','');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const end=new Date(+utcDay-2*day),start=new Date(+end-89*day);
const monthEnd=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),0));
async function get(url){
  for(let attempt=0;attempt<3;attempt++){
    try{
      const response=await fetch(url,{headers:{'User-Agent':'MemeHallArchive/2.0 (https://github.com/pyonsia04-prog/memehalloffame)'}});
      if(!response.ok)throw Error('HTTP '+response.status);
      const body=await response.json();
      if(!Array.isArray(body.items)||!body.items.length)throw Error('No data');
      return body.items;
    }catch(e){if(attempt===2)throw e;await sleep(1500*(attempt+1));}
  }
}
async function main(){
  let updated=0;
  for(const row of data.rows){
    const base='https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/'+row.language+'.wikipedia/all-access/user/'+encodeURIComponent(row.title);
    try{
      const latest=row.months.at(-1)?.month||'201601';
      const from=latest.slice(0,4)+'01'+'01';
      const monthly=await get(base+'/monthly/'+from+'/'+iso(monthEnd));
      await sleep(1200);
      const daily=await get(base+'/daily/'+iso(start)+'/'+iso(end));
      const merged=new Map(row.months.map(m=>[m.month,m.views]));
      for(const item of monthly)if(/^\d{10}/.test(item.timestamp)&&Number.isFinite(item.views)&&item.timestamp.slice(0,6)<=iso(monthEnd).slice(0,6))merged.set(item.timestamp.slice(0,6),item.views);
      const days=daily.filter(i=>/^\d{10}/.test(i.timestamp)&&Number.isFinite(i.views)).map(i=>({date:i.timestamp.slice(0,8),views:i.views})).sort((a,b)=>a.date.localeCompare(b.date));
      if(days.length<60)throw Error('Incomplete daily data');
      row.months=[...merged].sort((a,b)=>a[0].localeCompare(b[0])).map(([month,views])=>({month,views}));
      row.daily=days;row.updated=now.toISOString();updated++;
      console.log(row.id,'updated',days.at(-1).date);
    }catch(e){console.warn(row.id,'kept previous data:',e.message);}
    await sleep(1200);
  }
  if(!updated)throw Error('No articles refreshed');
  data.collected=now.toISOString();data.updatedCount=updated;data.totalCount=data.rows.length;
  fs.writeFileSync(file,prefix+JSON.stringify(data)+';','utf8');
  console.log('Updated',updated,'/',data.rows.length);
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
