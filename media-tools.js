/* Archive media tools. Original recordings are played through their source players. */
globalThis.MemeMedia = (() => {
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let ctx;
  const tr=(ja,en)=>ctx.lang()==='en'?en:ja;
  const recordings=[
    ['EX-31','Vw2SjMS__R8','HikakinGames',137,148],
    ['EX-66','UMMpG8z2iIQ','スカイピース',0,0],
    ['EX-04','2yJgwwDcgV8','NyanCat',0,0],
    ['EX-99','dQw4w9WgXcQ','Rick Astley',0,0],
    ['EX-105','J---aiyznGQ','Charlie Schmidt',0,0],
    ['EX-106','9bZkp7q19f0','PSY',0,0],
    ['EX-88','OdX4HB8hYAk','BBC News Tamil',0,0]
  ];
  function audioPanel(c){
    ctx=c;
    return '<section class="atlas-panel media-panel" id="meme-audio"><h3>'+esc(tr('ミーム音声ライブラリ','Meme audio library'))+'</h3><p>'+esc(tr('元動画の音声を公式・出典元のプレーヤーで再生します。再生ボタンを押すと動画が読み込まれます。','Play source recordings in their original video players. Videos load when you press play.'))+'</p>'+
      '<div class="media-audio-list">'+recordings.map(([id,video,author],i)=>{const e=ctx.data.find(e=>e.id===id);return e?'<div><button type="button" data-recording="'+i+'">▶ '+esc(e.name)+'</button><small>'+esc(author)+'</small><a href="https://www.youtube.com/watch?v='+video+'" target="_blank" rel="noopener">YouTube ↗</a></div>':'';}).join('')+'</div>'+
      '<div id="media-player" class="media-player" aria-live="polite"></div><p class="atlas-muted">'+esc(tr('収録した出典のみ再生できます。動画側の埋め込み制限により、YouTube での視聴が必要な場合があります。','Only listed sources are available. Some videos may require viewing on YouTube.'))+'</p></section>';
  }
  function play(i){
    const r=recordings[i],out=document.getElementById('media-player');if(!r||!out)return;
    const [id,video,author,start,end]=r,e=ctx.data.find(e=>e.id===id);
    out.innerHTML='<div class="media-player-head"><strong>'+esc(e.name)+' · '+esc(author)+'</strong><button type="button" data-recording-close>'+esc(tr('閉じる','Close'))+'</button></div>'+
      '<iframe title="'+esc(e.name)+'" src="https://www.youtube-nocookie.com/embed/'+video+'?autoplay=1'+(start?'&amp;start='+start:'')+(end?'&amp;end='+end:'')+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'+
      '<a href="https://www.youtube.com/watch?v='+video+(start?'&amp;t='+start+'s':'')+'" target="_blank" rel="noopener">'+esc(tr('元動画で再生 ↗','Open source video ↗'))+'</a>';
    out.scrollIntoView({block:'nearest'});
  }
  const cacheKey='memehall-image-index-v2';
  let index=null,building=null,run=0,previewUrl;
  try{index=JSON.parse(localStorage.getItem(cacheKey)||'null');}catch{}
  function imagePanel(c){
    ctx=c;
    return '<section class="atlas-panel media-panel" id="meme-image-search"><h3>'+esc(tr('画像からミーム検索','Search by image'))+'</h3><p>'+esc(tr('画像の色・輪郭・配置を図鑑の画像と比較します。画像は端末内で処理します。','Compare color, edges and layout with archive images. Processing stays on this device.'))+'</p>'+
      '<label class="media-drop" id="media-drop" tabindex="0">'+esc(tr('画像を選択、またはここにドロップ','Choose an image or drop it here'))+'<input id="media-file" type="file" accept="image/*"></label>'+
      '<div id="media-preview"></div><div id="media-search-status" role="status"></div><div id="media-results" class="media-results"></div></section>';
  }
  function load(url){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=url;});}
  function descriptor(img,crop){
    const canvas=document.createElement('canvas');canvas.width=24;canvas.height=24;
    const c=canvas.getContext('2d',{willReadFrequently:true});c.fillStyle='#fff';c.fillRect(0,0,24,24);
    const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
    const f=crop ? 0.8 : 1,sw=w*f,sh=h*f;
    c.drawImage(img,(w-sw)/2,(h-sh)/2,sw,sh,0,0,24,24);
    const p=c.getImageData(0,0,24,24).data,gray=[],rgb=[],edges=[],hist=Array(12).fill(0);
    for(let y=0;y<24;y++)for(let x=0;x<24;x++){
      const i=(y*24+x)*4,r=p[i],g=p[i+1],b=p[i+2];gray.push((r*3+g*6+b)/10);
      hist[Math.min(3,Math.floor(r/64))]++;hist[4+Math.min(3,Math.floor(g/64))]++;hist[8+Math.min(3,Math.floor(b/64))]++;
      if(x%3===1&&y%3===1)rgb.push(r,g,b);
    }
    for(let y=0;y<24;y+=3)for(let x=0;x<24;x+=3){let n=0;for(let j=y;j<y+3;j++)for(let k=x;k<x+3;k++){const q=j*24+k;n+=Math.abs(gray[q]-gray[j*24+Math.min(23,k+1)])+Math.abs(gray[q]-gray[Math.min(23,j+1)*24+k]);}edges.push(Math.round(n/18));}
    return {rgb,edges,hist:hist.map(n=>n/576)};
  }
  const variants=img=>[descriptor(img,false),descriptor(img,true)];
  const diff=(a,b)=>a.reduce((s,n,i)=>s+Math.abs(n-b[i]),0)/a.length;
  const distance=(a,b)=>diff(a.rgb,b.rgb)*.60+diff(a.edges,b.edges)*.25+diff(a.hist,b.hist)*255*.15;
  async function build(status){
    const ids=ctx.data.map(e=>e.id).join('|');
    if(index?.ids===ids)return index.rows;
    if(building)return building;
    building=(async()=>{
      const rows=[],data=ctx.data,base=new URL('./',document.baseURI);
      for(let i=0;i<data.length;i+=12){
        await Promise.all(data.slice(i,i+12).map(async e=>{
          const photo=globalThis.MemeGalleryPhotos?.[e.id]?.local;
          for(const src of ['gallery-art/'+e.id+'.svg',photo].filter(Boolean)){
            try{const img=await load(new URL(src,base).href);rows.push({id:e.id,src,features:variants(img)});}catch{}
          }
        }));
        status.textContent=tr('画像索引を準備中 ','Preparing image index ')+Math.min(i+12,data.length)+' / '+data.length;
      }
      index={ids,rows};try{localStorage.setItem(cacheKey,JSON.stringify(index));}catch{}
      return rows;
    })();
    try{return await building;}finally{building=null;}
  }
  async function search(file){
    const status=document.getElementById('media-search-status'),out=document.getElementById('media-results'),preview=document.getElementById('media-preview');
    if(!file||!status)return;
    const token=++run;if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=URL.createObjectURL(file);
    preview.innerHTML='<img src="'+previewUrl+'" alt="'+esc(tr('選択した画像','Selected image'))+'">';out.innerHTML='';
    try{
      status.textContent=tr('画像を読み込み中…','Reading image…');const query=variants(await load(previewUrl));
      const rows=await build(status);if(token!==run)return;
      const scores=new Map();
      for(const row of rows){const score=Math.min(...query.flatMap(q=>row.features.map(f=>distance(q,f))));const old=scores.get(row.id);if(!old||score<old.score)scores.set(row.id,{...row,score});}
      const best=[...scores.values()].sort((a,b)=>a.score-b.score).slice(0,8);
      status.textContent=tr('近い候補を表示しています。画像の類似度による推定です。','Showing similar candidates. Results are estimates.');
      out.innerHTML=best.map((r,i)=>{const e=ctx.data.find(e=>e.id===r.id);return e?'<a href="'+ctx.page(e)+'"><img src="'+esc(new URL(r.src,document.baseURI).href)+'" alt=""><strong>'+esc(e.name)+'</strong><small>#'+(i+1)+'</small></a>':'';}).join('');
      if(!best.length)status.textContent=tr('比較用の画像を読み込めませんでした。','No reference images could be loaded.');
      else globalThis.MemeBadgeExpansion?.mark('image',String(file.size)+':'+file.type);
    }catch{if(token===run)status.textContent=tr('画像を読み込めませんでした。別の画像を選んでください。','Could not read the image. Try another file.');}
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest?.('[data-recording],[data-recording-close]');if(!b||!ctx)return;
    if(b.hasAttribute('data-recording-close')){const p=document.getElementById('media-player');if(p)p.innerHTML='';}
    else play(Number(b.dataset.recording));
  });
  document.addEventListener('change',e=>{if(e.target.id==='media-file')search(e.target.files[0]);});
  document.addEventListener('dragover',e=>{if(e.target.closest?.('#media-drop'))e.preventDefault();});
  document.addEventListener('drop',e=>{if(e.target.closest?.('#media-drop')){e.preventDefault();search(e.dataTransfer.files[0]);}});
  document.addEventListener('paste',e=>{if(document.activeElement?.id==='media-drop'){const f=[...e.clipboardData.files].find(f=>f.type.startsWith('image/'));if(f){e.preventDefault();search(f);}}});
  return {audioPanel,imagePanel};
})();
