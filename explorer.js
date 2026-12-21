/* Interactive geography and discovery exhibits for the archive. */
globalThis.MemeExplorer = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const points = {jp:[138,37],us:[-99,39],gb:[-3,55],kr:[128,36],ca:[-106,57],au:[134,-25],de:[10,51],gh:[-2,8],tr:[35,39]};
  const sources={gh:'https://knowyourmeme.com/memes/coffin-dance-dancing-pallbearers',kr:'https://knowyourmeme.com/memes/gangnam-style',tr:'https://knowyourmeme.com/memes/salt-bae',jp:'https://knowyourmeme.com/memes/dramatic-chipmunk',us:'https://knowyourmeme.com/memes/numa-numa'};
  const challenges = [
    ['HOF-001','柴犬の写真に、独特な英語の言葉を添えた画像。','犬の写真が出発点。','A Shiba Inu photo paired with playful English phrases.','The original photo features a dog.'],
    ['EX-03','火に囲まれているのに、犬が平静を装う漫画。','「大丈夫」と言い聞かせる場面。','A dog stays calm while a room burns around it.','The character tries to stay calm.'],
    ['EX-04','虹の軌跡を残しながら飛ぶ、ポップな猫。','ループするアニメーション。','A pop-art cat flies through space leaving a rainbow.','It appears in a looping animation.'],
    ['EX-08','腕を広げて自分の名前を元気よく紹介するフレーズ。','ちょんまげ小僧のメンバー。','A lively self-introduction with arms spread wide.','It comes from the group Chonmage Kozo.'],
    ['EX-12','歩いている男性が、すれ違う別の女性に振り向く写真。','三人が写るストック写真。','A man turns to look at another woman while walking with his partner.','It is a stock photo featuring three people.'],
    ['EX-13','叫ぶ女性と、食卓に座る猫を並べた画像。','左右の画像を組み合わせたリアクション。','A yelling woman is paired with a cat at a table.','Two separate images were combined.'],
    ['EX-14','野球の話をしていない相手に、阪神を持ち出すなと返す言葉。','阪神タイガースに関するツッコミ。','A retort asking why the Hanshin Tigers were brought up.','A baseball-related comeback.'],
    ['EX-16','発言を聞いて、情報開示の話題につなげる短い言葉。','ネット上での発言をめぐる表現。','A short internet response referring to disclosure.','It refers to disclosure of information.'],
    ['EX-31','「何を」の後に四天王が続く、ヒカキンの動画の言葉。','2014年公開の動画に由来。','A Hikakin phrase ending in “Shitenno”.','It comes from a video published in 2014.'],
    ['EX-02','笑いを表す「ｗｗｗ」が草に見えることから生まれた言葉。','植物の名前と同じ表記。','A Japanese term for laughter derived from repeated w characters.','It is also a word for grass.'],
    ['EX-09','ドラマ『VIVANT』で相手を問い詰める台詞。','堺雅人が演じる人物の言葉。','A line used to interrogate someone in VIVANT.','The character is played by Masato Sakai.']
  ].filter((c,i,a)=>a.findIndex(x=>x[0]===c[0])===i);
  const key='memehall-discoveries-v1';
  let found={};try{found=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(found));}catch{}};
  let ctx,selected='jp',zoom=1,filter='all';
  const tr=(ja,en)=>ctx.lang()==='en'?en:ja;
  const count=id=>ctx.data.filter(e=>ctx.country(e)===id).length;
  const country=id=>ctx.countries.find(c=>c.id===id);
  const point=([lon,lat])=>[(lon+180)*2,(85-lat)*2];
  const name=id=>country(id)?.[ctx.lang()]||id;
  const btn=(id,label,pressed)=>'<button type="button" data-ex-country="'+id+'" aria-pressed="'+pressed+'">'+esc(label)+'</button>';
  function mapContent(){
    const shapes=globalThis.MemeWorldShapes||[];
    const center=points[selected]||[0,15], [cx,cy]=point(center);
    const w=720/zoom,h=340/zoom,x=Math.max(0,Math.min(720-w,cx-w/2)),y=Math.max(0,Math.min(340-h,cy-h/2));
    const paths=shapes.map(([id,d])=>'<path d="'+d+'" '+(points[id]&&count(id)?'data-ex-country="'+id+'" ':'')+'class="'+(id===selected?'selected':points[id]&&count(id)?'has-data':'land')+'"/>').join('');
    const markers=Object.entries(points).filter(([id])=>count(id)).map(([id,p])=>{
      const [px,py]=point(p);return '<g class="ex-marker '+(id===selected?'selected':'')+'" transform="translate('+px+' '+py+')" data-ex-country="'+id+'" role="button" tabindex="0" aria-label="'+esc(name(id)+' '+count(id))+'"><circle r="'+(9/zoom)+'"/><text text-anchor="middle" dominant-baseline="central" font-size="'+(8/zoom)+'">'+count(id)+'</text></g>';
    }).join('');
    const entries=ctx.data.filter(e=>ctx.country(e)===selected);
    return '<div class="ex-map-stage"><svg viewBox="'+[x,y,w,h].join(' ')+'" role="group" aria-label="'+esc(tr('世界地図。番号を選択できます','World map. Select a numbered marker'))+'">'+paths+markers+'</svg>'+
      '<div class="ex-map-zoom"><button type="button" data-ex-zoom="in" aria-label="'+esc(tr('拡大','Zoom in'))+'" '+(zoom>=2.5?'disabled':'')+'>＋</button><button type="button" data-ex-zoom="out" aria-label="'+esc(tr('縮小','Zoom out'))+'" '+(zoom<=1?'disabled':'')+'>−</button><button type="button" data-ex-zoom="reset">'+esc(tr('全世界','World'))+'</button></div></div>'+
      '<div class="ex-map-legend"><span><i></i>'+esc(tr('収蔵品のある国','Country with entries'))+'</span><span><b>3</b>'+esc(tr('数字は収蔵件数','Number of entries'))+'</span></div>'+
      '<div class="ex-country-picker" aria-label="'+esc(tr('国を選択','Choose country'))+'">'+ctx.countries.filter(c=>count(c.id)).sort((a,b)=>count(b.id)-count(a.id)).map(c=>btn(c.id,name(c.id)+' · '+count(c.id),selected===c.id)).join('')+'</div>'+
      '<div class="ex-results"><h4>'+esc(name(selected))+' <small>'+entries.length+' '+esc(tr('件','entries'))+'</small></h4><div class="ex-entry-list">'+entries.map(e=>'<a href="'+ctx.page(e)+'">'+esc(e.name)+'</a>').join('')+'</div>'+
      (sources[selected]?'<p class="ex-source"><a href="'+sources[selected]+'" target="_blank" rel="noopener">'+esc(tr('関連する出典を確認 ↗','Related source ↗'))+'</a></p>':'')+'</div>';
  }
  function mapPanel(context){
    ctx=context;
    return '<section id="world-meme-map" class="ex-section"><div class="ex-heading"><span>WORLD ATLAS</span><h3>'+esc(tr('世界ミームマップ','World meme map'))+'</h3><p>'+esc(tr('数字を押すか国を選ぶと、その国に関係する収蔵品を見られます。元ネタの場所を基準にした概略表示です。','Select a marker or country to browse its entries. Locations refer approximately to the original material.'))+'</p></div><div id="ex-map-content">'+mapContent()+'</div><p class="ex-source">'+esc(tr('地図データ','Map data'))+' · <a href="https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/" target="_blank" rel="noopener">Natural Earth</a> · Public domain</p></section>';
  }
  function discoveryContent(){
    const complete=challenges.filter(c=>found[c[0]]).length;
    const cards=challenges.filter(c=>filter==='all'||(filter==='found')===!!found[c[0]]).map(c=>{
      const e=ctx.data.find(e=>e.id===c[0]);if(!e)return '';
      const unlocked=!!found[c[0]];
      const options=[e,...ctx.data.filter(v=>v.id!==e.id&&['EX-03','EX-04','EX-08','EX-12','EX-13','EX-14','EX-16','EX-31','EX-09','HOF-001'].includes(v.id)).slice(0,3)];
      const shift=challenges.indexOf(c)%4;options.push(...options.splice(0,shift));
      return '<article class="ex-secret '+(unlocked?'unlocked':'')+'"><span class="ex-secret-state">'+esc(unlocked?tr('✓ 発見済み','✓ Found'):tr('◇ 未発見','◇ Undiscovered'))+'</span>'+
        '<h4>'+esc(unlocked?e.name:tr('謎のミーム','Mystery meme'))+' <small>№ '+String(challenges.indexOf(c)+1).padStart(2,'0')+'</small></h4>'+
        (unlocked?'<p>'+esc(ctx.lang()==='en'?(globalThis.MemeAtlasEnglish?.[e.id]||c[3]):e.description)+'</p><a href="'+ctx.page(e)+'">'+esc(tr('詳細ページを見る →','View details →'))+'</a>':
        '<p>'+esc(ctx.lang()==='en'?c[3]:c[1])+'</p><details><summary>'+esc(tr('追加ヒント','Extra hint'))+'</summary><p>'+esc(ctx.lang()==='en'?c[4]:c[2])+'</p></details>'+
        '<details><summary>'+esc(tr('候補から答える','Choose an answer'))+'</summary><div class="ex-options">'+options.map(v=>'<button type="button" data-ex-answer="'+c[0]+'" data-ex-choice="'+v.id+'">'+esc(v.name)+'</button>').join('')+'</div><p class="ex-feedback" role="status"></p></details>')+'</article>';
    }).join('');
    return '<div class="ex-progress"><strong>'+complete+' / '+challenges.length+' '+esc(tr('発見','found'))+'</strong><progress max="'+challenges.length+'" value="'+complete+'"></progress></div>'+
      '<div class="ex-filters">'+[['all',tr('すべて','All')],['new',tr('未発見','Undiscovered')],['found',tr('発見済み','Found')]].map(([id,label])=>'<button type="button" data-ex-filter="'+id+'" aria-pressed="'+(filter===id)+'">'+esc(label)+'</button>').join('')+'</div><p id="ex-discovery-status" role="status"></p><div class="ex-secret-grid">'+(cards||'<p>'+esc(tr('該当する展示はありません。','No exhibits in this view.'))+'</p>')+'</div>';
  }
  function secretsPanel(context){
    ctx={...ctx,...context};
    return '<section id="hidden-discoveries" class="ex-section"><div class="ex-heading"><span>DISCOVERY ROOM</span><h3>'+esc(tr('隠しミーム発見','Hidden meme discoveries'))+'</h3><p>'+esc(tr('ヒントを読んで「候補から答える」を開き、正しいミームを選びましょう。発見記録はこのブラウザーに保存されます。','Read a clue, open Choose an answer, and select the matching meme. Discoveries are saved in this browser.'))+'</p></div><div id="ex-discovery-content">'+discoveryContent()+'</div></section>';
  }
  function refreshMap(){const el=document.getElementById('ex-map-content');if(el)el.innerHTML=mapContent();}
  function refreshSecrets(){const el=document.getElementById('ex-discovery-content');if(el)el.innerHTML=discoveryContent();}
  function activate(b){
    if(b.dataset.exCountry){selected=b.dataset.exCountry;globalThis.MemeBadgeExpansion?.mark('map',selected);refreshMap();return;}
    if(b.dataset.exZoom){zoom=b.dataset.exZoom==='reset'?1:b.dataset.exZoom==='in'?Math.min(2.5,zoom+.5):Math.max(1,zoom-.5);refreshMap();return;}
    if(b.dataset.exFilter){filter=b.dataset.exFilter;refreshSecrets();return;}
    if(b.dataset.exAnswer){
      const status=b.closest('.ex-secret').querySelector('.ex-feedback');
      if(b.dataset.exAnswer===b.dataset.exChoice){found[b.dataset.exAnswer]=true;save();refreshSecrets();const s=document.getElementById('ex-discovery-status');if(s)s.textContent=tr('発見しました！発見済みの展示から詳細を見られます。','Discovered! Open the found exhibit to see its details.');}
      else status.textContent=tr('違います。ヒントを確認してもう一度選んでください。','Try again. Check the hint if you need it.');
    }
  }
  document.addEventListener('click',e=>{const b=e.target.closest?.('[data-ex-country],[data-ex-zoom],[data-ex-filter],[data-ex-answer]');if(b&&ctx)activate(b);});
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-ex-country]')){e.preventDefault();activate(e.target);}});
  return {mapPanel,secretsPanel};
})();
