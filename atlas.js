(() => {
  'use strict';
  const data=globalThis.MemeAtlasData || [];
  const byId=new Map(data.map(e=>[e.id,e]));
  const root=document.documentElement;
  const detail=document.body.dataset.memeId;
  const storage='memehall-atlas-v3';
  const issue='https://github.com/pyonsia04-prog/memehalloffame/issues/1';
  const api='https://api.github.com/repos/pyonsia04-prog/memehalloffame/issues/1/comments';
  const owner='pyonsia04-prog';
  const prefix='MEMEHALL-ATLAS/1 ';
  const images={
    'HOF-001':{url:'https://upload.wikimedia.org/wikipedia/commons/7/70/Doge_meme.png',page:'https://commons.wikimedia.org/wiki/File:Doge_meme.png',author:'Roberto Vasarri',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'},
    'EX-100':{url:'https://upload.wikimedia.org/wikipedia/commons/4/44/CatLolCatExample.jpg',page:'https://commons.wikimedia.org/wiki/File:CatLolCatExample.jpg',author:'Paulo Ordoveza',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/'}
  };
  const references={
    'HOF-001':{source:'https://foundation.dogecoin.com/blog/2024-05-24-kabosu-obituary/'},
    'EX-88':{source:'https://knowyourmeme.com/editorials/interviews/benjamin-aidoo-of-ghanas-dancing-pallbearers-shares-his-experience-with-inspiring-the-coffin-dance-meme',video:'https://www.youtube.com/watch?v=XG4GxnWWjzo'},
    'EX-90':{source:'https://knowyourmeme.com/editorials/guides/where-did-the-surprised-pikachu-come-from-the-infamous-pokemon-meme-explained'}
  };
  const genres={'画像・リアクション':'Images & reactions','セリフ・ネットスラング':'Quotes & slang','キャラクター・動画':'Characters & video','人物・ネット文化':'People & internet culture','スポーツ':'Sports','ゲーム':'Games','アニメ':'Anime','漫画':'Manga','特撮':'Tokusatsu','CM・広告':'Commercials','映画':'Film','ドラマ':'Drama'};
  const countries=[
    {id:'jp',ja:'日本',en:'Japan',x:282,y:73},
    {id:'us',ja:'米国',en:'United States',x:85,y:65},
    {id:'gb',ja:'英国',en:'United Kingdom',x:171,y:48},
    {id:'kr',ja:'韓国',en:'South Korea',x:270,y:72},
    {id:'ca',ja:'カナダ',en:'Canada',x:83,y:43},
    {id:'au',ja:'オーストラリア',en:'Australia',x:292,y:139},
    {id:'de',ja:'ドイツ',en:'Germany',x:184,y:52},
    {id:'gh',ja:'ガーナ',en:'Ghana',x:162,y:82},
    {id:'other',ja:'海外・国未確認',en:'Overseas, country unknown',x:0,y:0}
  ];
  const known={
    us:['Doge','This Is Fine','Grumpy Cat','Crying Jordan','Salt Bae','Distracted Boyfriend','Bernie Sanders Mittens','Success Kid','Bad Luck Brian','Stonks','Galaxy Brain','Change My Mind','Hide the Pain Harold','Overly Attached Girlfriend','Ermahgerd','Disaster Girl','Scumbag Steve','Dramatic Chipmunk','Leeroy Jenkins','Skibidi Toilet','Grimace Shake','Trollface','Rage Comics','Advice Animals','Keyboard Cat','Harlem Shake','Ice Bucket Challenge','Drake Hotline Bling','OK Boomer','Is This a Pigeon?'],
    gb:['Coffin Dance'],
    ca:[],
    kr:['Gangnam Style','Chaeyoung Drinking'],
    au:[],
    de:[],
    jp:['Doge','Surprised Pikachu'],
    gh:['Coffin Dance']
  };
  // Only assign countries when an origin is known; the rest remain unconfirmed.
  known.us=known.us.filter(n=>n!=='Doge');
  known.us.push('Pepe the Frog');
  known.gb=[];
  const normal=s=>String(s||'').toLowerCase().replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff]/g,'');
  const countryNames=new Map(Object.entries(known).flatMap(([id,names])=>names.map(n=>[normal(n),id])));
  function country(e){return countryNames.get(normal(e.name))||(e.origin==='jp'?'jp':'other');}
  function read(){try{return JSON.parse(localStorage.getItem(storage)||'{}')||{};}catch{return {};}}
  let state=read();
  function save(){try{localStorage.setItem(storage,JSON.stringify(state));}catch{}}
  state.views ||= {};
  state.visited ||= [];
  state.unlocks ||= [];
  const lang=()=>state.lang==='en'?'en':'ja';
  const t=(ja,en)=>lang()==='en'?en:ja;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const el=id=>document.getElementById(id);
  const dateKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const page=e=>(detail?'../':'meme/')+encodeURIComponent(e.id)+'/';
  const link=e=>'<a href="'+page(e)+'">'+esc(e.name)+'</a>';
  const countryLabel=e=>{const c=countries.find(c=>c.id===country(e));return c[lang()];};
  let approved=new Map(), proposals=[], feedLoaded=false;
  function description(e){return (lang()==='en'&&(state.translations?.[e.id]||globalThis.MemeAtlasEnglish?.[e.id])) || approved.get(e.id)?.text || e.description;}
  function preferences(){
    root.dataset.atlasTheme=state.theme==='dark'?'dark':'light';
    root.dataset.atlasSize=state.size||'normal';
    root.dataset.atlasLayout=state.layout||'grid';
    root.lang=lang();
  }
  preferences();
  function art(e){
    const original=globalThis.MemeQuizArt?.svg(e.id);
    if(original)return original;
    let hash=0;for(const c of e.id)hash=(hash*31+c.charCodeAt(0))>>>0;
    const hue=hash%360;
    return '<svg viewBox="0 0 320 160" role="img" aria-label="図鑑の抽象イラスト"><rect width="320" height="160" rx="12" fill="hsl('+hue+' 45% 89%)"/><circle cx="239" cy="44" r="46" fill="hsl('+hue+' 55% 76%)"/><path d="M0 130 Q80 65 163 115 T320 99 V160 H0Z" fill="hsl('+hue+' 45% 69%)"/><rect x="99" y="43" width="122" height="73" rx="18" fill="hsl('+hue+' 38% 37%)"/><text x="160" y="91" text-anchor="middle" font-size="30" font-family="system-ui" fill="white">'+esc(e.id.split('-').pop())+'</text></svg>';
  }
  function visual(e){
    const image=images[e.id];
    if(!image)return '<div class="atlas-art">'+art(e)+'<div class="atlas-caption">'+esc(t('図鑑用イラスト・原画像ではありません','Archive illustration · not the original image'))+'</div></div>';
    return '<figure class="atlas-art atlas-photo"><img src="'+esc(image.url)+'" alt="'+esc(e.name)+'" loading="lazy"><figcaption class="atlas-caption">'+
      '<a href="'+esc(image.page)+'" target="_blank" rel="noopener">'+esc(image.author)+' / Wikimedia Commons</a> · <a href="'+esc(image.licenseUrl)+'" target="_blank" rel="noopener">'+esc(image.license)+'</a> · '+esc(t('代表例・画像変更なし','Representative example · unmodified'))+'</figcaption>'+
      '<div class="atlas-image-fallback" hidden>'+art(e)+'</div></figure>';
  }
  async function translateEntry(e){
    const status=el('atlas-translation-status');
    if(!status)return;
    if(!('Translator' in globalThis)){status.textContent=t('このブラウザーは端末内翻訳に対応していません。外部翻訳をご利用ください。','On-device translation is unavailable in this browser. Use the external translation link.');return;}
    try{
      status.textContent=t('翻訳を準備しています…','Preparing translation…');
      const translator=await Translator.create({sourceLanguage:'ja',targetLanguage:'en'});
      const result=await translator.translate(approved.get(e.id)?.text||e.description);
      state.translations ||= {};state.translations[e.id]=result;save();translator.destroy();renderDetail();
    }catch{status.textContent=t('翻訳できませんでした。外部翻訳をご利用ください。','Translation failed. Use the external translation link.');}
  }
  async function translateVisible(){
    const status=el('atlas-batch-status');if(!status)return;
    if(!('Translator' in globalThis)){status.textContent='このブラウザーは端末内翻訳に対応していません。個別ページに外部翻訳の案内があります。';return;}
    const items=[...document.querySelectorAll('#cards [data-card-id]')].map(c=>byId.get(c.dataset.cardId))
      .filter(e=>e&&!state.translations?.[e.id]&&!globalThis.MemeAtlasEnglish?.[e.id]);
    if(!items.length){status.textContent=t('このページの英訳は準備済みです。','This page is already translated.');return;}
    try{
      status.textContent='翻訳を準備しています…';
      const translator=await Translator.create({sourceLanguage:'ja',targetLanguage:'en'});
      state.translations ||= {};let n=0;
      for(const e of items){
        state.translations[e.id]=await translator.translate(approved.get(e.id)?.text||e.description);
        n++;save();status.textContent='Translated '+n+' / '+items.length;
      }
      translator.destroy();decorate();
    }catch{status.textContent='翻訳を完了できませんでした。個別ページでも翻訳できます。';}
  }
  function recordView(e){
    let counted=false;
    try{const key='atlas-view-'+e.id+'-'+dateKey();counted=!!sessionStorage.getItem(key);sessionStorage.setItem(key,'1');}catch{}
    if(!counted){
      const day=dateKey();state.views[e.id] ||= {};
      state.views[e.id][day]=(state.views[e.id][day]||0)+1;
      for(const days of Object.values(state.views))for(const d of Object.keys(days))if(d<dateKey(new Date(Date.now()-400*86400000)))delete days[d];
    }
    if(!state.visited.includes(e.id))state.visited.push(e.id);
    save();
  }
  function counts(ids=null){
    const days={};
    for(const [id,values] of Object.entries(state.views))if(!ids||ids.includes(id))for(const [day,n] of Object.entries(values))days[day]=(days[day]||0)+Number(n||0);
    return days;
  }
  function chart(days){
    const list=Array.from({length:30},(_,i)=>{const d=new Date();d.setDate(d.getDate()-29+i);return {day:dateKey(d),n:days[dateKey(d)]||0};});
    const max=Math.max(1,...list.map(d=>d.n)), total=list.reduce((s,d)=>s+d.n,0);
    const bars=list.map((d,i)=>{const h=86*d.n/max;return '<rect x="'+(32+i*10.4)+'" y="'+(100-h)+'" width="7" height="'+h+'" rx="2" fill="var(--atlas-accent)"><title>'+d.day+' / '+d.n+'</title></rect>';}).join('');
    return '<div class="atlas-chart"><svg viewBox="0 0 360 127" role="img" aria-label="'+esc(t('過去30日の閲覧数 ','Views over 30 days ')+total)+'"><path d="M30 14 V100 H350" fill="none" stroke="var(--atlas-line)"/><text x="24" y="18" text-anchor="end" font-size="10" fill="currentColor">'+max+'</text>'+bars+
      '<text x="30" y="117" font-size="10" fill="currentColor">'+list[0].day.slice(5)+'</text><text x="350" y="117" text-anchor="end" font-size="10" fill="currentColor">'+list[29].day.slice(5)+'</text></svg></div><p class="atlas-caption">'+esc(t('過去30日・このブラウザーの記録','Last 30 days · this browser only'))+' · '+total+'</p>';
  }
  function renderDetail(){
    const e=byId.get(detail);if(!e)return;
    const sourceUrl=approved.get(e.id)?.source||references[e.id]?.source||e.timelineSource||e.source;
    const source=sourceUrl&&/^https?:\/\//i.test(sourceUrl)?'<a href="'+esc(sourceUrl)+'" target="_blank" rel="noopener"> '+esc(t('参考資料 ↗','Source ↗'))+'</a>':'';
    const correction=approved.get(e.id);
    el('atlas-detail-content').innerHTML=
      '<div class="atlas-actions"><button data-setting="lang" data-value="ja">日本語</button><button data-setting="lang" data-value="en">English</button></div>'+
      '<section class="atlas-hero"><div><div class="atlas-kicker">MEME ENCYCLOPEDIA / '+esc(e.id)+'</div><h1>'+esc(e.name)+'</h1>'+
      '<div class="atlas-tags">'+[countryLabel(e),...e.genres.map(g=>lang()==='en'?(genres[g]||g):g)].map(g=>'<span class="atlas-tag">'+esc(g)+'</span>').join('')+'</div>'+
      '<p>'+esc(description(e))+'</p>'+(lang()==='en'&&!globalThis.MemeAtlasEnglish?.[e.id]&&!state.translations?.[e.id]?'<div class="atlas-caption">Japanese original · English translation pending. <button data-translate="'+esc(e.id)+'">Translate on device</button> <a href="https://translate.google.com/?sl=ja&amp;tl=en&amp;text='+encodeURIComponent(correction?.text||e.description)+'&amp;op=translate" target="_blank" rel="noopener">Translate externally ↗</a><p id="atlas-translation-status" role="status"></p></div>':'')+
      '</div>'+visual(e)+'</section>'+
      '<section class="atlas-panel"><h2>'+esc(t('元ネタと記録','Origins & history'))+'</h2><p>'+esc(t('年表の記録','Timeline record'))+'　'+esc(e.date||t('未確認','Unconfirmed'))+(e.dateKind&&lang()==='ja'?' · '+esc(e.dateKind):'')+'</p>'+
      (e.history?'<p>'+esc(t(e.history,'Japanese timeline record · '+e.history))+'</p>':'')+'<div class="atlas-actions">'+source+
      (references[e.id]?.video?'<a href="'+esc(references[e.id].video)+'" target="_blank" rel="noopener">'+esc(t('関連動画 ↗','Related video ↗'))+'</a>':'')+
      '<a href="https://www.youtube.com/results?search_query='+encodeURIComponent(e.name)+'" target="_blank" rel="noopener">'+esc(t('関連動画を検索 ↗','Find related videos ↗'))+'</a></div></section>'+
      '<section class="atlas-panel"><h2>'+esc(t('閲覧の推移','View history'))+'</h2>'+chart(counts([e.id]))+'</section>'+
      correctionForm(e);
    updatePressed();
  }
  function correctionForm(e){
    return '<section class="atlas-panel"><h2>'+esc(t('図鑑の訂正提案','Suggest a correction'))+'</h2><p>'+esc(t('提案は公開の GitHub に投稿され、管理人の承認後に図鑑へ反映されます。個人情報は書かないでください。','Suggestions are posted publicly to GitHub and appear after curator approval. Do not include personal information.'))+'</p>'+
      '<form class="atlas-correction" data-id="'+esc(e.id)+'"><label>'+esc(t('修正後の解説','Corrected description'))+'<textarea name="text" required maxlength="1500" rows="4"></textarea></label>'+
      '<label>'+esc(t('出典の URL','Source URL'))+'<input name="source" type="url" required placeholder="https://"></label><button type="submit">'+esc(t('提案コードを作成','Prepare suggestion'))+'</button>'+
      '<div class="atlas-output" hidden><label>'+esc(t('投稿コード','Posting code'))+'<textarea readonly rows="3"></textarea></label><div class="atlas-actions"><button type="button" data-copy>'+esc(t('コピー','Copy'))+'</button><a href="'+issue+'" target="_blank" rel="noopener">'+esc(t('GitHub で投稿 ↗','Post on GitHub ↗'))+'</a></div><p class="atlas-status" role="status"></p></div></form></section>';
  }
  function updatePressed(){
    document.querySelectorAll('[data-setting]').forEach(b=>{
      const key=b.dataset.setting, value=state[key]||({lang:'ja',theme:'light',size:'normal',layout:'grid'}[key]);
      b.setAttribute('aria-pressed',String(value===b.dataset.value));
    });
  }
  function settings(){
    const group=(key,values)=>'<div class="atlas-controls">'+values.map(([v,label])=>'<button data-setting="'+key+'" data-value="'+v+'">'+esc(label)+'</button>').join('')+'</div>';
    return '<section class="atlas-panel"><h3>'+esc(t('表示設定','Display settings'))+'</h3><p>'+esc(t('言語・配色・文字サイズ・カード表示をこの端末に保存します。','Language, color, text size and card layout are saved on this device.'))+'</p>'+
      '<label>'+esc(t('解説の言語','Description language'))+'</label>'+group('lang',[['ja','日本語'],['en','English']])+
      '<label>'+esc(t('配色','Theme'))+'</label>'+group('theme',[['light',t('ライト','Light')],['dark',t('ダーク','Dark')]])+
      '<label>'+esc(t('文字サイズ','Text size'))+'</label>'+group('size',[['small',t('小','Small')],['normal',t('標準','Normal')],['large',t('大','Large')]])+
      '<label>'+esc(t('カード表示','Card layout'))+'</label>'+group('layout',[['grid',t('グリッド','Grid')],['list',t('一覧','List')]])+'</section>';
  }
  function mapSvg(){
    return '<svg viewBox="0 0 340 180" role="img" aria-label="世界の概略図"><rect width="340" height="180" rx="12" fill="var(--atlas-tint)"/>'+
      '<g fill="var(--atlas-line)" stroke="var(--atlas-muted)" stroke-width=".6" stroke-linejoin="round">'+
      '<path d="M20 37 L43 26 80 22 104 30 126 38 115 53 98 56 92 69 78 76 69 90 56 82 45 65 30 59Z"/>'+
      '<path d="M88 82 L108 87 123 104 119 120 109 137 100 155 94 142 91 120 83 103Z"/>'+
      '<path d="M153 42 L166 32 185 33 198 39 194 52 180 58 168 55 161 62 149 55Z"/>'+
      '<path d="M157 62 L178 59 195 71 200 90 188 111 178 133 166 124 159 104 149 87Z"/>'+
      '<path d="M191 36 L219 25 250 24 273 34 305 35 315 48 297 57 280 65 270 80 258 82 249 69 237 79 226 72 217 61 199 57Z"/>'+
      '<path d="M269 119 L292 114 311 124 313 139 296 145 275 139 265 130Z"/>'+
      '<path d="M276 67 l5 5 -2 8 -4 -4Z M305 147 l5 3 -3 8 -4 -2Z"/></g>'+
      countries.filter(c=>c.x).map(c=>'<circle cx="'+c.x+'" cy="'+c.y+'" r="3.6" fill="var(--atlas-accent)" stroke="var(--atlas-panel)" stroke-width="1.3"><title>'+esc(c[lang()])+'</title></circle>').join('')+'</svg>';
  }
  function mapPanel(){
    return '<section class="atlas-panel"><h3>'+esc(t('世界ミームマップ','World meme map'))+'</h3><p>'+esc(t('元ネタの発祥地を概略地図に表示します。世界的な流行の発祥地とは異なる場合があります。国が未確認の海外ミームは別枠です。','Approximate locations of original material, which may differ from where the meme spread. Unconfirmed overseas origins are grouped separately.'))+'</p>'+
      '<div class="atlas-map">'+mapSvg()+'</div><div class="atlas-controls">'+countries.map(c=>'<button data-country="'+c.id+'">'+esc(c[lang()])+' · '+data.filter(e=>country(e)===c.id).length+'</button>').join('')+
      '</div><div id="atlas-country-results" class="atlas-status"></div></section>';
  }
  function annualPanel(){
    const year=new Date().getFullYear();
    return '<section class="atlas-panel"><h3>'+esc(t('年間ミーム大賞','Annual meme awards'))+'</h3><p>'+esc(t('公開された月間投票を年ごとに集計します。年の途中は暫定結果です。','Monthly public ballots are counted by year. Current-year results are provisional.'))+'</p>'+
      '<label>'+esc(t('対象年','Year'))+' <select id="atlas-year">'+Array.from({length:5},(_,i)=>'<option value="'+(year-i)+'">'+(year-i)+'</option>').join('')+'</select></label><div id="atlas-awards" class="atlas-status">'+esc(t('集計を読み込みます。','Loading results.'))+'</div></section>';
  }
  function awards(){
    const target=el('atlas-awards');if(!target)return;
    if(!feedLoaded){target.textContent=t('公開投票を読み込めませんでした。再読み込みしてください。','Public ballots could not be loaded. Reload to try again.');return;}
    const year=el('atlas-year').value;
    const records=globalThis.atlasBallots||[];
    const cats=[[t('今年のミーム','Meme of the year'),()=>true],[t('海外ミーム','Overseas'),e=>e.origin==='world'],[t('アニメミーム','Anime'),e=>e.genres.includes('アニメ')]];
    target.innerHTML=cats.map(([label,test])=>{
      const tally=new Map();
      for(const v of records){const e=byId.get(v.id);if(v.year===year&&e&&test(e))tally.set(e.id,(tally.get(e.id)||0)+1);}
      const top=[...tally].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,3);
      return '<h4>'+esc(label)+'</h4>'+(top.length?'<ol>'+top.map(([id,n])=>'<li>'+link(byId.get(id))+' · '+n+'</li>').join('')+'</ol>':esc(t('対象の投票はありません。','No ballots for this year.')));
    }).join('');
  }
  function audioPanel(){
    const names=['Doge','This Is Fine','草','ぬるぽ→ガッ','やれやれだぜ'];
    const items=names.map(n=>data.find(e=>normal(e.name)===normal(n))).filter(Boolean);
    return '<section class="atlas-panel"><h3>'+esc(t('ミーム音声ライブラリ','Audio library'))+'</h3><p>'+esc(t('ブラウザーの合成音声による名前の読み上げと、独自生成した効果音です。原作の音声は収録していません。','Browser-generated speech reads names aloud. Sound effects are synthesized here. Original recordings are not included.'))+'</p>'+
      '<div class="atlas-controls">'+items.map(e=>'<button data-speak="'+esc(e.id)+'">▶ '+esc(e.name)+'</button>').join('')+
      ['chime','pop','click'].map(s=>'<button data-sound="'+s+'">♪ '+esc(({chime:t('チャイム','Chime'),pop:t('ポップ','Pop'),click:t('クリック','Click')})[s])+'</button>').join('')+
      '</div><p class="atlas-status" id="atlas-audio-status" role="status"></p></section>';
  }
  let audioContext;
  function sound(kind){
    const C=globalThis.AudioContext||globalThis.webkitAudioContext;
    if(!C){el('atlas-audio-status').textContent=t('このブラウザーでは再生できません。','Audio is unavailable.');return;}
    audioContext ||= new C();
    audioContext.resume();
    const now=audioContext.currentTime, notes=kind==='chime'?[523,659,784]:kind==='pop'?[620]:[240];
    notes.forEach((f,i)=>{const o=audioContext.createOscillator(),g=audioContext.createGain(),start=now+i*.12;
      o.type='sine';o.frequency.setValueAtTime(f,start);g.gain.setValueAtTime(.001,start);g.gain.exponentialRampToValueAtTime(.12,start+.015);g.gain.exponentialRampToValueAtTime(.001,start+.16);
      o.connect(g);g.connect(audioContext.destination);o.start(start);o.stop(start+.17);});
  }
  const secrets=[
    {id:'first',name:'図鑑のしおり',en:'Archive bookmark',condition:1,ja:'閉じた図鑑から、しおりだけがひょっこり顔を出す。図鑑オリジナルの隠し展示です。',eng:'A bookmark peeks out of a closed archive. An original hidden exhibit.'},
    {id:'three',name:'三つの足あと',en:'Three footprints',condition:3,ja:'三つの足あとをたどると、最後は図鑑の入口に戻ってくる。図鑑オリジナルの隠し展示です。',eng:'Three footprints lead right back to the archive entrance. An original hidden exhibit.'},
    {id:'ten',name:'収蔵庫の探検家',en:'Archive explorer',condition:10,ja:'十冊の記録を読み終えた探検家が、次のページを探している。図鑑オリジナルの隠し展示です。',eng:'An explorer who has read ten records searches for the next page. An original hidden exhibit.'}
  ];
  function secretsPanel(){
    return '<section class="atlas-panel"><h3>'+esc(t('隠しミーム発見','Hidden discoveries'))+'</h3><p>'+esc(t('個別ページを訪れると、図鑑オリジナルの隠し展示が解放されます。','Visit individual pages to unlock original archive exhibits.'))+'</p><ul class="atlas-list">'+
      secrets.map(s=>'<li>'+(state.visited.length>=s.condition?'<details><summary>🔓 '+esc(t(s.name,s.en))+'</summary><p>'+esc(t(s.ja,s.eng))+'</p></details>':esc('🔒 '+t(s.condition+'件の詳細ページを訪問', 'Visit '+s.condition+' detail pages')))+'</li>').join('')+'</ul></section>';
  }
  function conservation(){
    const now=new Date(), split=dateKey(new Date(now.getTime()-30*86400000)), start=dateKey(new Date(now.getTime()-60*86400000));
    const rows=data.map(e=>{
      const d=state.views[e.id]||{};let before=0,after=0;
      for(const [day,n] of Object.entries(d)){if(day>=start&&day<split)before+=n;else if(day>=split)after+=n;}
      for(const day of globalThis.atlasPosts?.[e.id]||[]){if(day>=start&&day<split)before++;else if(day>=split)after++;}
      const drop=before>=3?(before-after)/before:0;
      return {e,before,after,drop};
    }).filter(r=>r.drop>=.25).sort((a,b)=>b.drop-a.drop).slice(0,30);
    return '<section class="atlas-panel"><h3>'+esc(t('ミーム絶滅危惧種制度','Endangered meme register'))+'</h3><p>'+esc(t('直近30日とその前30日の、このブラウザーの閲覧数と公開コメント数を合計して比較します。前期間3件以上を対象に、減少率75%以上をⅠ類、50%以上をⅡ類、25%以上を準絶滅とします。全利用者の閲覧数は未集計です。','Compares this browser’s views plus public comments across two 30-day periods. At least 3 earlier events are required. Declines of 75%, 50% and 25% mark classes I, II and preliminary. Site-wide views are not included.'))+'</p>'+
      (rows.length?'<ul class="atlas-list">'+rows.map(r=>'<li>'+link(r.e)+' · '+esc(r.drop>=.75?t('Ⅰ類','Class I'):r.drop>=.5?t('Ⅱ類','Class II'):t('準絶滅','Preliminary'))+' · '+r.before+' → '+r.after+'</li>').join('')+'</ul>':'<p>'+esc(t('分類に必要な閲覧記録がまだありません。','Not enough browsing history to classify entries yet.'))+'</p>')+'</section>';
  }
  function imagePanel(){
    return '<section class="atlas-panel"><h3>'+esc(t('画像からミーム検索','Search by image'))+'</h3><p>'+esc(t('画像を端末内で比較します。比較対象は解説イラストと一部の代表画像です。選んだ画像は送信されません。','Images are compared on this device against illustrations and selected representative images. Your image is not uploaded.'))+'</p>'+
      '<label>'+esc(t('画像を選択','Choose an image'))+' <input id="atlas-image" type="file" accept="image/*"></label><div id="atlas-image-results" class="atlas-status" role="status"></div></section>';
  }
  function fingerprint(image){
    const c=document.createElement('canvas');c.width=8;c.height=8;const ctx=c.getContext('2d',{willReadFrequently:true});
    ctx.fillStyle='#fff';ctx.fillRect(0,0,8,8);ctx.drawImage(image,0,0,8,8);
    return Array.from(ctx.getImageData(0,0,8,8).data).filter((_,i)=>i%4!==3);
  }
  function loadImage(url){return new Promise((resolve,reject)=>{const im=new Image();if(/^https:/.test(url))im.crossOrigin='anonymous';im.onload=()=>resolve(im);im.onerror=reject;im.src=url;});}
  async function imageSearch(file){
    const target=el('atlas-image-results');if(!file||!target)return;
    target.textContent=t('比較中…','Comparing…');const url=URL.createObjectURL(file);
    try{
      const input=fingerprint(await loadImage(url)), matches=[];
      for(const id of globalThis.MemeQuizArt?.ids||[]){
        const e=byId.get(id), svg=globalThis.MemeQuizArt.svg(id);if(!e||!svg)continue;
        const blob=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
        try{const ref=fingerprint(await loadImage(blob));const distance=ref.reduce((s,n,i)=>s+Math.abs(n-input[i]),0)/ref.length;matches.push({e,distance});}finally{URL.revokeObjectURL(blob);}
      }
      for(const [id,photo] of Object.entries(images)){
        const e=byId.get(id);if(!e)continue;
        try{const ref=fingerprint(await loadImage(photo.url));const distance=ref.reduce((s,n,i)=>s+Math.abs(n-input[i]),0)/ref.length;matches.push({e,distance});}catch{}
      }
      matches.sort((a,b)=>a.distance-b.distance);
      const unique=[...new Map(matches.map(m=>[m.e.id,m]).reverse()).values()].sort((a,b)=>a.distance-b.distance);
      target.innerHTML='<p>'+esc(t('色と配置が近い候補','Closest colors and layout'))+'</p><ol>'+unique.slice(0,5).map(m=>'<li>'+link(m.e)+'</li>').join('')+'</ol>';
    }catch{target.textContent=t('画像を読み込めませんでした。','Could not read this image.');}
    finally{URL.revokeObjectURL(url);}
  }
  function notificationPanel(){
    return '<section class="atlas-panel"><h3>'+esc(t('新着ミーム通知','New meme alerts'))+'</h3><p>'+esc(t('次にサイトを開いたとき、前回以降の追加を確認します。サイトを閉じている間は通知されません。','New entries are checked when you next open the site. Alerts do not run while the site is closed.'))+'</p>'+
      '<button data-notify>'+esc(t('ブラウザー通知を有効にする','Enable browser notifications'))+'</button><p id="atlas-notify-status" class="atlas-status" role="status"></p></section>';
  }
  async function notificationRegistration(){
    if(!('serviceWorker' in navigator))return null;
    try{
      const base=new URL(detail?'../../':'./',document.baseURI);
      return await navigator.serviceWorker.register(new URL('atlas-worker.js',base),{scope:base.href});
    }catch{return null;}
  }
  async function notifyNew(names){
    const registration=await notificationRegistration();
    const title=t('新着ミーム','New memes'),options={body:names.slice(0,3).join(' / ')};
    try{if(registration)await registration.showNotification(title,options);else new Notification(title,options);}catch{}
  }
  function checkNew(){
    const ids=data.map(e=>e.id);
    if(Array.isArray(state.catalog)){
      const added=data.filter(e=>!state.catalog.includes(e.id));
      if(added.length){
        const status=el('atlas-notify-status');if(status)status.textContent=t('新着：','New: ')+added.map(e=>e.name).join('、');
        if(state.notify&&'Notification' in globalThis&&Notification.permission==='granted'){
          notifyNew(added.map(e=>e.name));
        }
      }
    }
    state.catalog=ids;save();
  }
  function correctionDesk(){
    return '<section class="atlas-panel"><h3>'+esc(t('訂正提案の管理','Correction review'))+'</h3><p>'+esc(t('各ミームの詳細ページから提案できます。管理人は GitHub の投稿を確認し、承認コードを同じ場所に投稿してください。','Suggestions come from individual pages. The curator can review them and post the approval code in the same GitHub discussion.'))+'</p>'+
      '<div id="atlas-proposals" class="atlas-status">'+esc(t('読み込み中…','Loading…'))+'</div><a href="'+issue+'" target="_blank" rel="noopener">'+esc(t('管理用の投稿を開く ↗','Open discussion ↗'))+'</a></section>';
  }
  function mount(){
    let section=el('atlas-tools');
    if(!section){
      section=document.createElement('section');section.id='atlas-tools';section.className='atlas-wrap';
      (el('collection')||document.querySelector('main')).insertAdjacentElement('afterend',section);
      const nav=document.querySelector('.nav-links');
      if(nav){const a=document.createElement('a');a.href='#atlas-tools';a.textContent='図鑑ツール';nav.append(a);}
    }
    section.innerHTML='<div class="atlas-kicker">Archive tools</div><h2>'+esc(t('図鑑ツール','Archive tools'))+'</h2>'+
      '<p>'+esc(t('表示設定、世界の分布、年間表彰や収蔵記録をまとめて確認できます。','Explore display settings, origins, annual awards and archive records.'))+'</p>'+
      '<nav class="atlas-nav"><a href="#atlas-settings">'+esc(t('表示設定','Settings'))+'</a><a href="#atlas-explore">'+esc(t('探索','Explore'))+'</a><a href="#atlas-records">'+esc(t('記録と管理','Records'))+'</a></nav>'+
      '<div id="atlas-settings">'+settings()+'</div><div id="atlas-explore" class="atlas-grid">'+mapPanel()+imagePanel()+audioPanel()+secretsPanel()+'</div>'+
      '<div id="atlas-records" class="atlas-grid">'+annualPanel()+'<section class="atlas-panel"><h3>'+esc(t('図鑑の閲覧統計','Archive views'))+'</h3>'+chart(counts())+'</section><div id="atlas-conservation">'+conservation()+'</div>'+notificationPanel()+correctionDesk()+'</div>';
    updatePressed();awards();drawProposals();
  }
  function mobileNavigation(){
    const nav=document.querySelector('.nav-links'), holder=document.querySelector('header .nav');
    if(nav&&holder&&!el('atlas-mobile-nav')){
      const menu=document.createElement('details');menu.id='atlas-mobile-nav';
      menu.innerHTML='<summary>メニュー</summary><nav aria-label="スマホ用メニュー">'+nav.innerHTML+'</nav>';
      holder.append(menu);
      menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false;});
    }
    const group=document.querySelector('.catalog-filter-group');
    if(group&&!group.parentElement.matches('details')){
      const fold=document.createElement('details');fold.className='atlas-filter-fold';
      fold.innerHTML='<summary>発祥・ジャンルで絞り込む</summary>';
      group.before(fold);fold.append(group);
      const media=matchMedia('(max-width:700px)');
      const adjust=()=>{fold.open=!media.matches;};adjust();media.addEventListener('change',adjust);
    }
    const heading=document.querySelector('#collection .section-head');
    if(heading&&!el('atlas-quick-settings')){
      const bar=document.createElement('div');bar.id='atlas-quick-settings';bar.className='atlas-wrap atlas-quick';
      bar.innerHTML='<div class="atlas-controls"><span>解説の言語</span><button data-setting="lang" data-value="ja">日本語</button><button data-setting="lang" data-value="en">English</button><button data-batch-translate>このページを英訳</button></div><p id="atlas-batch-status" class="atlas-status" role="status"></p>';
      heading.after(bar);updatePressed();
    }
  }
  function decorate(){
    document.querySelectorAll('#cards .card[data-card-id]').forEach(card=>{
      const e=byId.get(card.dataset.cardId);if(!e)return;
      let a=card.querySelector('.atlas-card-link');
      if(!a){a=document.createElement('a');a.className='atlas-card-link';a.href=page(e);card.append(a);}
      const label=t('詳しく見る →','View details →');if(a.textContent!==label)a.textContent=label;
      const p=card.querySelector('p');if(p&&p.textContent!==description(e))p.textContent=description(e);
    });
  }
  function drawProposals(){
    const target=el('atlas-proposals');if(!target)return;
    if(!feedLoaded){target.textContent=t('公開投稿を読み込めませんでした。','Public discussion could not be loaded.');return;}
    target.innerHTML=proposals.length?proposals.slice(-20).reverse().map(p=>
      '<div class="atlas-tile"><strong>'+esc(byId.get(p.id)?.name||p.id)+'</strong><p>'+esc(p.text)+'</p><a href="'+esc(p.source)+'" target="_blank" rel="noopener">'+esc(t('出典 ↗','Source ↗'))+'</a>'+
      (p.approved?'<p>'+esc(t('承認済み','Approved'))+'</p>':'<button data-approval="'+esc(p.key)+'">'+esc(t('承認コードをコピー','Copy approval code'))+'</button>')+'</div>').join(''):esc(t('訂正提案はまだありません。','No suggestions yet.'));
  }
  async function loadFeed(){
    try{
      let url=api+'?per_page=100', comments=[];
      for(let i=0;url&&i<10;i++){
        const r=await fetch(url);if(!r.ok)throw Error('feed');
        comments.push(...await r.json());url=/<([^>]+)>; rel="next"/.exec(r.headers.get('Link')||'')?.[1]||'';
      }
      const approvals=new Set(), list=[], ballots=[], posts={};
      for(const c of comments){
        if(c.updated_at!==c.created_at)continue;
        const body=(c.body||'').trim();
        const vote=/^投票\s*[:：]\s*((?:EX|HOF)-\d+)\s*$/i.exec(body);
        const month=new Date(new Date(c.created_at).getTime()+9*3600000).toISOString().slice(0,7);
        if(vote&&byId.has(vote[1].toUpperCase()))ballots.push({id:vote[1].toUpperCase(),year:month.slice(0,4),user:c.user?.login,month});
        const communityLine=body.split(/\r?\n/).find(line=>line.startsWith('MEMEHALL-COMMUNITY/1 '));
        if(communityLine){try{const p=JSON.parse(communityLine.slice('MEMEHALL-COMMUNITY/1 '.length));if(p.type==='comment'&&byId.has(p.meme)){(posts[p.meme] ||= []).push(month+'-'+String(new Date(new Date(c.created_at).getTime()+9*3600000).getUTCDate()).padStart(2,'0'));}}catch{}}
        if(!body.startsWith(prefix))continue;
        let p;try{p=JSON.parse(body.slice(prefix.length));}catch{continue;}
        if(p.type==='approve'&&c.user?.login?.toLowerCase()===owner)approvals.add(String(p.key));
        if(p.type==='correction'&&byId.has(p.id)&&typeof p.text==='string'&&p.text.length<=1500&&/^https?:\/\//i.test(p.source||''))
          list.push({id:p.id,text:p.text,source:p.source,key:String(c.id)});
      }
      const seen=new Set();
      globalThis.atlasBallots=ballots.filter(v=>{const k=v.user+'-'+v.month;if(seen.has(k))return false;seen.add(k);return true;});
      globalThis.atlasPosts=posts;
      proposals=list.map(p=>({...p,approved:approvals.has(p.key)}));
      approved=new Map();for(const p of proposals)if(p.approved)approved.set(p.id,p);
      feedLoaded=true;
      if(detail)renderDetail();else{decorate();awards();drawProposals();const box=el('atlas-conservation');if(box)box.innerHTML=conservation();}
    }catch{feedLoaded=false;if(!detail){awards();drawProposals();}}
  }
  async function copy(text,status){
    try{await navigator.clipboard.writeText(text);if(status)status.textContent=t('コピーしました。','Copied.');}
    catch{if(status)status.textContent=t('コードを選択してコピーしてください。','Select and copy the code.');}
  }
  document.addEventListener('click',async event=>{
    const b=event.target.closest('button');if(!b)return;
    if(b.dataset.setting){
      state[b.dataset.setting]=b.dataset.value;save();preferences();
      if(detail)renderDetail();else{mount();decorate();if(feedLoaded)awards();}
    }else if(b.hasAttribute('data-batch-translate')){
      state.lang='en';save();preferences();mount();decorate();updatePressed();
      translateVisible();
    }else if(b.dataset.translate){
      translateEntry(byId.get(b.dataset.translate));
    }else if(b.dataset.country){
      const items=data.filter(e=>country(e)===b.dataset.country);
      el('atlas-country-results').innerHTML=items.length?'<ul class="atlas-list">'+items.map(e=>'<li>'+link(e)+'</li>').join('')+'</ul>':esc(t('該当する収蔵品はありません。','No matching entries.'));
    }else if(b.dataset.speak){
      const e=byId.get(b.dataset.speak),status=el('atlas-audio-status');
      if(!('speechSynthesis' in globalThis)){status.textContent=t('読み上げに対応していません。','Speech is unavailable.');return;}
      speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(e.name);u.lang=lang()==='en'?'en-US':'ja-JP';speechSynthesis.speak(u);
      status.textContent=e.name;
    }else if(b.dataset.sound){try{sound(b.dataset.sound);}catch{el('atlas-audio-status').textContent=t('再生できませんでした。','Playback failed.');}}
    else if(b.hasAttribute('data-notify')){
      const s=el('atlas-notify-status');
      if(!('Notification' in globalThis)){s.textContent=t('通知に対応していません。','Notifications are unavailable.');return;}
      try{const permission=await Notification.requestPermission();state.notify=permission==='granted';if(state.notify)await notificationRegistration();save();s.textContent=state.notify?t('通知を有効にしました。','Notifications enabled.'):t('通知は許可されませんでした。','Permission was not granted.');}catch{s.textContent=t('通知を利用できません。','Notifications are unavailable.');}
    }else if(b.hasAttribute('data-copy')){
      const box=b.closest('.atlas-output');copy(box.querySelector('textarea').value,box.querySelector('[role=status]'));
    }else if(b.dataset.approval){
      const key=b.dataset.approval,code=prefix+JSON.stringify({type:'approve',key});
      await copy(code,el('atlas-proposals'));
      const p=document.createElement('textarea');p.readOnly=true;p.value=code;el('atlas-proposals').append(p);p.select();
    }
  });
  document.addEventListener('change',event=>{
    if(event.target.id==='atlas-image')imageSearch(event.target.files[0]);
    if(event.target.id==='atlas-year')awards();
  });
  document.addEventListener('error',event=>{
    if(event.target.matches?.('.atlas-photo img')){
      event.target.hidden=true;const fallback=event.target.parentElement.querySelector('.atlas-image-fallback');if(fallback)fallback.hidden=false;
    }
  },true);
  document.addEventListener('click',event=>{
    const card=event.target.closest?.('#cards .card[data-card-id]');
    if(!card||event.target.closest('a,button,input,select,textarea')||String(getSelection()).length)return;
    const e=byId.get(card.dataset.cardId);if(e)location.href=page(e);
  });
  document.addEventListener('submit',event=>{
    const form=event.target;if(!form.matches('.atlas-correction'))return;event.preventDefault();
    const f=new FormData(form),text=String(f.get('text')).trim(),source=String(f.get('source')).trim();
    if(!text||!/^https?:\/\//i.test(source))return;
    const out=form.querySelector('.atlas-output');out.hidden=false;
    out.querySelector('textarea').value=prefix+JSON.stringify({type:'correction',id:form.dataset.id,text,source});
    out.querySelector('[role=status]').textContent=t('コードをコピーし、GitHub に貼り付けて投稿してください。','Copy the code and post it on GitHub.');
  });
  if(detail){
    const e=byId.get(detail);if(e){recordView(e);renderDetail();checkNew();}
  }else{
    mount();mobileNavigation();decorate();checkNew();
    const cards=el('cards');if(cards)new MutationObserver(decorate).observe(cards,{childList:true,subtree:true});
  }
  loadFeed();
})();
