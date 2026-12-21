/* Annual awards, external cultural attention, appraisal and fictional combinations. */
globalThis.MemeCulture=(()=>{
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let ctx,awardYear=String(new Date().getFullYear()),category='all',mode='monthly',currentQuestion=0,answer=null,order=[],fusionSeed=0,notes=[];
  const tr=(ja,en)=>ctx?.lang()==='en'?en:ja;
  const id=e=>ctx.data.find(x=>x.id===e);
  const cats=()=>[
    ['all',tr('総合','Overall'),()=>true],['world',tr('海外発','International'),e=>e.origin==='world'],
    ['anime',tr('アニメ','Anime'),e=>e.genres.includes('アニメ')],['manga',tr('漫画','Manga'),e=>e.genres.includes('漫画')],
    ['game',tr('ゲーム','Games'),e=>e.genres.includes('ゲーム')],['sport',tr('スポーツ','Sports'),e=>e.genres.includes('スポーツ')],
    ['film',tr('映画','Film'),e=>e.genres.includes('映画')]
  ];
  function heading(k,title,desc){return '<div class="culture-heading"><span>'+k+'</span><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p></div>';}
  function annualPanel(c){
    ctx=c;const y=new Date().getFullYear();
    return '<section class="culture-section" id="annual-awards">'+heading('ANNUAL AWARDS',tr('年間ミーム大賞','Annual meme awards'),tr('年間投票と月間投票の年間集計を切り替えて、部門別に結果を確認できます。','Explore annual ballots and yearly totals from monthly voting by category.'))+
      '<div class="culture-controls"><label>'+esc(tr('対象年','Year'))+' <select id="culture-year">'+Array.from({length:6},(_,i)=>'<option value="'+(y-i)+'" '+(awardYear===String(y-i)?'selected':'')+'>'+(y-i)+'</option>').join('')+'</select></label>'+
      '<label>'+esc(tr('集計方法','Count by'))+' <select id="culture-mode"><option value="annual" '+(mode==='annual'?'selected':'')+'>'+esc(tr('年間投票','Annual ballots'))+'</option><option value="monthly" '+(mode==='monthly'?'selected':'')+'>'+esc(tr('月間投票の年間合計','Monthly totals'))+'</option></select></label></div>'+
      '<div class="culture-chips" id="culture-categories"></div><div id="culture-awards-result" role="status"></div>'+
      '<details class="culture-details"><summary>'+esc(tr('年間投票に参加する','Cast an annual vote'))+'</summary><p>'+esc(tr('対象年の現在の部門に1人1票です。コードをコピーし、GitHub の公開コメントとして投稿してください。','One annual vote per GitHub account and category. Copy the code and post it as a public GitHub comment.'))+'</p>'+
      '<label>'+esc(tr('ミームを探す','Find a meme'))+' <input id="culture-nominee-search" placeholder="'+esc(tr('名前で検索','Search by name'))+'"></label><select id="culture-nominee" aria-label="'+esc(tr('投票先','Nominee'))+'"></select>'+
      '<button type="button" data-culture-vote>'+esc(tr('投票コードを用意','Prepare ballot'))+'</button><div id="culture-vote-output"></div></details>'+
      '<p class="culture-note">'+esc(tr('年間投票は現在の年のみ受付。月間集計は既存の月間投票を合算します。同票は名前順で表示します。公開コメントが読み込めない場合は集計できません。','Annual voting is open for the current year. Monthly totals sum existing monthly ballots. Ties are displayed alphabetically. Results require the public discussion to load.'))+'</p></section>';
  }
  function nominees(){
    const select=document.getElementById('culture-nominee');if(!select)return;
    const q=(document.getElementById('culture-nominee-search')?.value||'').toLowerCase(),test=cats().find(c=>c[0]===category)[2];
    select.innerHTML=ctx.data.filter(e=>test(e)&&e.name.toLowerCase().includes(q)).map(e=>'<option value="'+esc(e.id)+'">'+esc(e.name)+'</option>').join('');
    const b=document.querySelector('[data-culture-vote]');if(b)b.disabled=!select.value||awardYear!==String(new Date().getFullYear());
  }
  function awards(loaded){
    const box=document.getElementById('culture-awards-result'),chips=document.getElementById('culture-categories');if(!box||!chips)return;
    const choices=cats();chips.innerHTML=choices.map(([key,label])=>'<button type="button" data-culture-category="'+key+'" aria-pressed="'+(category===key)+'">'+esc(label)+'</button>').join('');
    nominees();
    if(!loaded){box.textContent=tr('公開投票を読み込めませんでした。再読み込みしてください。','Public ballots could not be loaded. Reload to try again.');return;}
    const test=choices.find(c=>c[0]===category)[2],records=(mode==='annual'?(globalThis.cultureAnnualBallots||[]):(globalThis.atlasBallots||[]))
      .filter(v=>v.year===awardYear&&(mode!=='annual'||v.category===category)&&id(v.id)&&test(id(v.id)));
    const tally=new Map(),months=Array(12).fill(0);
    for(const v of records){tally.set(v.id,(tally.get(v.id)||0)+1);const m=Number(v.month?.slice(5,7));if(m>=1&&m<=12)months[m-1]++;}
    const ranked=[...tally].sort((a,b)=>b[1]-a[1]||id(a[0]).name.localeCompare(id(b[0]).name,'ja'));
    const card=([key,n],i)=>{const e=id(key);return '<a class="culture-podium-card" href="'+ctx.page(e)+'"><small>'+esc(['1','2','3'][i]||String(i+1))+' '+esc(tr('位','place'))+'</small><strong>'+esc(e.name)+'</strong><span>'+n+' '+esc(tr('票','votes'))+'</span></a>';};
    const max=Math.max(1,...months);
    box.innerHTML='<div class="culture-stats"><strong>'+records.length+' <small>'+esc(tr('票','votes'))+'</small></strong><span>'+ranked.length+' '+esc(tr('候補','nominees'))+'</span><span>'+esc(awardYear===String(new Date().getFullYear())?tr('集計中・暫定','Current year · provisional'):tr('過去の集計','Past results'))+'</span></div>'+
      (ranked.length?'<div class="culture-podium">'+ranked.slice(0,3).map(card).join('')+'</div>'+
      (ranked.length>3?'<details class="culture-details"><summary>'+esc(tr('全順位を見る','View full ranking'))+'</summary><ol>'+ranked.map(([key,n])=>'<li><a href="'+ctx.page(id(key))+'">'+esc(id(key).name)+'</a> · '+n+'</li>').join('')+'</ol></details>':''):
      '<p>'+esc(tr('この条件の投票はまだありません。','No ballots for this selection yet.'))+'</p>')+
      '<h4>'+esc(tr('月別の投票数','Votes by month'))+'</h4><div class="culture-months">'+months.map((n,i)=>'<div title="'+(i+1)+' / '+n+'"><span>'+n+'</span><i style="height:'+Math.max(2,65*n/max)+'px"></i><small>'+(i+1)+'</small></div>').join('')+'</div>';
  }
  const notesKey='memehall-culture-observations-v1';
  try{notes=JSON.parse(localStorage.getItem(notesKey)||'[]');}catch{}
  const saveNotes=()=>{try{localStorage.setItem(notesKey,JSON.stringify(notes));}catch{}};
  function trend(row){
    const m=row.months;if(m.length<36)return null;
    const recent=m.slice(-12).reduce((s,v)=>s+v.views,0);
    let peak=0,peakEnd='';
    for(let i=11;i<m.length-12;i++){
      const n=m.slice(i-11,i+1).reduce((s,v)=>s+v.views,0);
      if(n>peak){peak=n;peakEnd=m[i].month;}
    }
    if(!peak)return null;
    const drop=1-recent/peak;
    return {row,recent,peak,peakEnd,drop,level:drop>=.8?1:drop>=.6?2:drop>=.4?3:0};
  }
  let levelFilter='all';
  const levels=()=>({1:tr('Ⅰ類 · 関心が大幅に減少','Class I · sharp decline'),2:tr('Ⅱ類 · 関心が減少','Class II · decline'),3:tr('準絶滅 · 減少傾向','Preliminary · falling'),0:tr('基準未満・再注目を含む','Below threshold / renewed interest')});
  function conservation(c){
    ctx=c;
    return '<section class="culture-section" id="culture-conservation">'+heading('CULTURAL CONSERVATION',tr('ミーム絶滅危惧種制度','Endangered meme register'),tr('サイト外の文化的な関心が薄れてきたミームを、公開資料の推移から探します。','Explore memes with declining external cultural attention using public data.'))+
      '<p class="culture-note">'+esc(tr('指標は Wikipedia 記事の月間閲覧数です。実際の投稿・使用回数は測定していません。過去の12か月最高値と直近12か月を比較します。','The metric is monthly Wikipedia article views. It does not count actual meme usage. The latest 12 months are compared with the highest earlier 12-month period.'))+'</p>'+
      '<div id="culture-conservation-results"></div><details class="culture-details"><summary>'+esc(tr('外部での使用例を記録する','Record an external example'))+'</summary>'+
      '<form id="culture-observation"><label>'+esc(tr('ミーム','Meme'))+' <select name="id">'+ctx.data.map(e=>'<option value="'+esc(e.id)+'">'+esc(e.name)+'</option>').join('')+'</select></label>'+
      '<label>'+esc(tr('公開された使用例の URL','Public example URL'))+' <input name="url" type="url" required placeholder="https://"></label>'+
      '<label>'+esc(tr('観察メモ','Observation'))+' <input name="note" required maxlength="200"></label><button>'+esc(tr('この端末に保存','Save on this device'))+'</button></form><div id="culture-observations"></div></details></section>';
  }
  function drawConservation(){
    const box=document.getElementById('culture-conservation-results');if(!box)return;
    const source=globalThis.MemeCultureData||{rows:[]},rows=source.rows.map(trend).filter(x=>x&&id(x.row.id)).sort((a,b)=>b.drop-a.drop);
    const l=levels();
    box.innerHTML='<p class="culture-note">'+esc(tr('資料取得日','Data collected'))+' '+esc(source.collected)+' · <a href="https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/getting-started.html" target="_blank" rel="noopener">Wikimedia Analytics</a></p>'+
      '<div class="culture-chips">'+['all','1','2','3','0'].map(k=>'<button type="button" data-culture-level="'+k+'" aria-pressed="'+(levelFilter===k)+'">'+esc(k==='all'?tr('すべて','All'):l[k])+'</button>').join('')+'</div>'+
      '<div class="culture-conservation-grid">'+rows.filter(r=>levelFilter==='all'||String(r.level)===levelFilter).map(r=>{
        const e=id(r.row.id),pct=Math.round(r.drop*100),last=r.row.months.slice(-12),max=Math.max(1,...last.map(m=>m.views));
        const change=pct>=0?tr(pct+'%減',pct+'% lower'):tr(Math.abs(pct)+'%増',Math.abs(pct)+'% higher');
        return '<article class="culture-record"><small>'+esc(l[r.level])+'</small><h4><a href="'+ctx.page(e)+'">'+esc(e.name)+'</a></h4><strong>'+esc(change)+'</strong>'+
          '<div class="culture-spark" aria-label="'+esc(tr('直近12か月の閲覧数','Views in the latest 12 months'))+'">'+last.map(m=>'<i title="'+esc(m.month)+' · '+m.views+'" style="height:'+Math.max(2,36*m.views/max)+'px"></i>').join('')+'</div>'+
          '<p>'+esc(tr('過去最高の12か月','Earlier peak 12 months'))+' ('+esc(r.peakEnd)+') '+r.peak.toLocaleString()+' → '+r.recent.toLocaleString()+' '+esc(tr('閲覧','views'))+' ('+esc(last[0].month)+'–'+esc(last.at(-1).month)+')</p>'+
          '<a href="'+esc(r.row.article)+'" target="_blank" rel="noopener">Wikipedia ↗</a> · <a href="https://trends.google.com/trends/explore?date=today%205-y&amp;q='+encodeURIComponent(e.name)+'" target="_blank" rel="noopener">Google Trends ↗</a></article>';
      }).join('')+'</div><p class="culture-note">'+esc(tr('判定は減少率80%以上をⅠ類、60%以上をⅡ類、40%以上を準絶滅とする参考分類です。記事がないミームは未判定です。再流行や検索語の違いも考慮してください。','Reference classes use declines of 80%, 60% and 40%. Memes without an article are unclassified. Revivals and search terms can affect interpretation.'))+'</p>';
    drawNotes();
  }
  function drawNotes(){const box=document.getElementById('culture-observations');if(box)box.innerHTML=notes.map(n=>'<p><a href="'+esc(n.url)+'" target="_blank" rel="noopener">'+esc(id(n.id)?.name||n.id)+'</a> · '+esc(n.note)+' <button type="button" data-note-remove="'+esc(n.key)+'">'+esc(tr('削除','Remove'))+'</button></p>').join('');}
  const questions=[
    ['EX-04',2011,'us','猫が虹の軌跡を残して宇宙を飛ぶ、ループ動画。映像の原画の制作地を考えよう。','A looping video of a cat flying through space with a rainbow. Consider the animation’s origin.'],
    ['EX-03',2013,'us','周囲が燃えているのに、犬が平静を装う漫画の一コマ。','A comic panel of a dog calmly sitting in a burning room.'],
    ['EX-08',2023,'jp','動画グループのメンバーが、腕を広げて元気よく自己紹介。','A video creator spreads their arms for a lively self-introduction.'],
    ['EX-31',2014,'jp','ゲーム実況の発言が別の言葉に聞こえ、後年の編集動画で広まった。','A line in a gameplay video sounded like a different phrase in later edits.'],
    ['EX-105',2007,'us','猫が電子キーボードを弾く映像が、動画の締めくくりに使われた。','A cat playing an electronic keyboard became a video outro.'],
    ['EX-106',2012,'kr','韓国の歌手による、馬に乗るようなダンスを含む音楽動画。','A Korean performer’s music video features a horse-riding dance.'],
    ['EX-12',2015,'es','歩く三人の写真に、役割を表すラベルを付ける形式。元の写真の撮影地を考えよう。','A photo of three people walking is reused with role labels. Consider where the photo was taken.'],
    ['EX-99',2007,'unknown','別の内容だと思って開いたリンクから、ある1980年代の曲が流れる。ネット上の発祥国は未確定として扱います。','A misleading link leads to a song from the 1980s. The meme’s country of origin is treated as unconfirmed.'],
    ['EX-199',2018,'jp','猫のイラストが職場の安全確認をする姿と短い掛け声で広まった。','A cat illustration with a workplace safety-check catchphrase.'],
    ['EX-260',2002,'jp','掲示板で短い投稿に対して、決まった返答が付く掛け合い。','A short message-board post gets a fixed reply.'],
    ['EX-269',2004,'us','ウェブカメラの前で曲に合わせて口パクと身振りをする動画。','A webcam lip-sync and dance video became widely shared.'],
    ['EX-88',2020,'gh','踊りながら棺を運ぶ人々の映像が、失敗動画のオチに使われた。映像の舞台を考えよう。','Dancing pallbearers appear as the punchline in fail videos. Consider the setting of the footage.']
  ];
  const origins=()=>[['jp',tr('日本','Japan')],['us',tr('米国','United States')],['kr',tr('韓国','South Korea')],['es',tr('スペイン','Spain')],['gh',tr('ガーナ','Ghana')],['unknown',tr('国未確定','Unconfirmed')]];
  const decades=()=>Array.from({length:10},(_,i)=>1960+i*10);
  const genreNames=['画像・リアクション','セリフ・ネットスラング','キャラクター・動画','人物・ネット文化','スポーツ','ゲーム','アニメ','漫画','特撮','CM・広告','映画','ドラマ'];
  function shuffle(){order=questions.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}currentQuestion=0;answer=null;}
  function appraisal(c){ctx=c;if(!order.length)shuffle();return '<section class="culture-section" id="meme-appraisal">'+heading('MEME APPRAISAL',tr('ミーム鑑定団','Meme appraisal'),tr('ヒントから年代・発祥地・ジャンルを推理します。回答後に元ネタと答えを公開します。','Infer the period, origin and genre from a clue. The original is revealed after answering.'))+'<div id="culture-appraisal-body"></div></section>';}
  function drawAppraisal(){
    const box=document.getElementById('culture-appraisal-body');if(!box)return;
    const q=questions[order[currentQuestion]],e=id(q[0]);if(!e)return;
    const genres=globalThis.MemeAtlasEnglish&&ctx.lang()==='en'?genreNames.map(g=>[g,({ '画像・リアクション':'Images & reactions','セリフ・ネットスラング':'Quotes & slang','キャラクター・動画':'Characters & video','人物・ネット文化':'People & culture','スポーツ':'Sports','ゲーム':'Games','アニメ':'Anime','漫画':'Manga','特撮':'Tokusatsu','CM・広告':'Commercials','映画':'Film','ドラマ':'Drama'})[g]]):genreNames.map(g=>[g,g]);
    box.innerHTML='<p class="culture-note">'+esc(tr('鑑定','Appraisal'))+' '+(currentQuestion+1)+' / '+order.length+'</p><blockquote class="culture-clue">'+esc(ctx.lang()==='en'?q[4]:q[3])+'</blockquote>'+
      (answer?'<div class="culture-reveal"><strong>'+esc(answer.score+' / 3 '+tr('項目正解','correct'))+'</strong><h4><a href="'+ctx.page(e)+'">'+esc(e.name)+'</a></h4><p>'+esc(tr('基準年','Reference year'))+' '+q[1]+' · '+esc(origins().find(o=>o[0]===q[2])[1])+' · '+esc(e.genres.join(' / '))+'</p><p>'+esc(e.description)+'</p></div><button type="button" data-culture-next>'+esc(tr('次の鑑定','Next appraisal'))+'</button>':
      '<form id="culture-answer"><label>'+esc(tr('年代','Decade'))+' <select name="decade" required><option value="">—</option>'+decades().map(n=>'<option value="'+n+'">'+n+esc(tr('年代','s'))+'</option>').join('')+'</select></label>'+
      '<label>'+esc(tr('発祥地','Origin'))+' <select name="origin" required><option value="">—</option>'+origins().map(([v,l])=>'<option value="'+v+'">'+esc(l)+'</option>').join('')+'</select></label>'+
      '<label>'+esc(tr('ジャンル','Genre'))+' <select name="genre" required><option value="">—</option>'+genres.map(([v,l])=>'<option value="'+esc(v)+'">'+esc(l)+'</option>').join('')+'</select></label>'+
      '<button>'+esc(tr('鑑定して正解を公開','Reveal answer'))+'</button><button type="button" data-culture-skip>'+esc(tr('答えを見る','Show answer'))+'</button></form>')+
      '<p class="culture-note">'+esc(tr('年代は各問題で採用した元動画の公開年、または流行年を基準にします。','The reference year is the source release or the year of wider spread.'))+'</p>';
  }
  function alchemy(c){
    ctx=c;
    return '<section class="culture-section" id="meme-alchemy">'+heading('MEME ALCHEMY',tr('ミーム錬金術','Meme alchemy'),tr('2つのミームの特徴を組み合わせ、架空の名前・設定・図鑑イラストを生成します。','Combine two memes into a fictional name, concept and archive illustration.'))+
      '<div class="culture-controls">'+['a','b'].map((k,i)=>'<label>'+esc(tr(i?'素材 B':'素材 A',i?'Ingredient B':'Ingredient A'))+' <select id="fusion-'+k+'">'+ctx.data.map((e,j)=>'<option value="'+esc(e.id)+'" '+(j===i?'selected':'')+'>'+esc(e.name)+'</option>').join('')+'</select></label>').join('')+
      '<button type="button" data-fuse>'+esc(tr('錬成する','Combine'))+'</button></div><div id="fusion-result" role="status"></div><div id="fusion-saved"></div></section>';
  }
  const traits={'画像・リアクション':['表情が変化する','changing expressions'],'セリフ・ネットスラング':['決め台詞を繰り返す','a repeating catchphrase'],'キャラクター・動画':['短いループで動く','a short looping scene'],'人物・ネット文化':['語り手が登場する','a narrator appears'],'スポーツ':['試合の逆転を狙う','a dramatic comeback'],'ゲーム':['ステージを攻略する','a game stage to clear'],'アニメ':['動きのある演出','animated scenes'],'漫画':['コマごとの展開','comic panels'],'特撮':['変身する演出','a transformation'],'CM・広告':['商品を紹介する','a product pitch'],'映画':['映画のような場面転換','cinematic cuts'],'ドラマ':['登場人物の掛け合い','character dialogue']};
  const endings=['大作戦','劇場','ループ','チャレンジ','祭り','研究所'];
  let fusion=null,saved=[];try{saved=JSON.parse(localStorage.getItem('memehall-fusions-v1')||'[]');}catch{}
  function motif(genre,color){
    const shapes={
      '画像・リアクション':'<circle cx="0" cy="0" r="34"/><circle cx="-12" cy="-6" r="3" fill="white"/><circle cx="12" cy="-6" r="3" fill="white"/><path d="M-15 10 Q0 25 15 10" fill="none" stroke="white" stroke-width="5"/>',
      'セリフ・ネットスラング':'<path d="M-36-24 Q-36-34-24-34H25Q36-34 36-22V12Q36 24 23 24H-6L-22 37V24H-25Q-36 24-36 12Z"/><path d="M-20-9H20M-20 3H10" stroke="white" stroke-width="5"/>',
      'スポーツ':'<circle r="34"/><path d="M-32 0H32M0-32V32M-23-23Q5 0-23 23M23-23Q-5 0 23 23" fill="none" stroke="white" stroke-width="4"/>',
      'ゲーム':'<path d="M-25-23Q0-30 25-23L36 17Q39 31 26 27L10 14H-10L-26 27Q-39 31-36 17Z"/><path d="M-20-10V8M-29-1H-11" stroke="white" stroke-width="5"/><circle cx="18" cy="-4" r="5" fill="white"/>',
      'キャラクター・動画':'<rect x="-35" y="-26" width="70" height="52" rx="12"/><path d="M-9-15L17 0-9 15Z" fill="white"/>',
      'CM・広告':'<path d="M-30-10L24-32V23L-30 9Z"/><path d="M-15 12L-9 34H3L-2 15" />'
    };
    return '<g fill="'+color+'">'+(shapes[genre]||'<path d="M0-36L10-11 36-8 16 9 22 35 0 20-22 35-16 9-36-8-10-11Z"/>')+'</g>';
  }
  function fusionArt(a,b){
    return '<svg class="fusion-illustration" viewBox="0 0 320 150" role="img" aria-label="'+esc(tr('錬成した架空のイラスト','Fictional combination illustration'))+'">'+
      '<defs><linearGradient id="fusion-bg"><stop stop-color="#5644a8"/><stop offset="1" stop-color="#178c91"/></linearGradient></defs>'+
      '<rect width="320" height="150" rx="16" fill="url(#fusion-bg)"/><g fill="#fff" opacity=".18">'+
      Array.from({length:14},(_,i)=>'<circle cx="'+((i*47+13)%310+5)+'" cy="'+((i*29+11)%140+5)+'" r="'+(i%3+1)+'"/>').join('')+'</g>'+
      '<g transform="translate(125 76) rotate(-14) scale(1.2)">'+motif(a.genres[0],'#ffc968')+'</g>'+
      '<g transform="translate(193 76) rotate(14) scale(1.2)">'+motif(b.genres[0],'#f18caf')+'</g>'+
      '<path d="M156 26l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="white"/></svg>';
  }
  function fuse(){
    const a=id(document.getElementById('fusion-a')?.value),b=id(document.getElementById('fusion-b')?.value),out=document.getElementById('fusion-result');if(!a||!b||!out)return;
    if(a.id===b.id){out.textContent=tr('異なる2つのミームを選んでください。','Choose two different memes.');return;}
    const part=s=>Array.from(s).slice(0,Math.max(2,Math.min(8,Math.ceil(Array.from(s).length*.55)))).join('');
    const ta=traits[a.genres[0]]||traits['画像・リアクション'],tb=traits[b.genres[0]]||traits['セリフ・ネットスラング'];
    const title=part(a.name)+' × '+part(b.name)+' '+endings[fusionSeed++%endings.length];
    fusion={title,a:a.id,b:b.id,text:tr('「'+a.name+'」の「'+ta[0]+'」と「'+b.name+'」の「'+tb[0]+'」が同時に起こる架空のミーム。','A fictional combination of '+a.name+' ('+ta[1]+') and '+b.name+' ('+tb[1]+').')};
    showFusion(fusion);
  }
  function showFusion(f){
    const a=id(f.a),b=id(f.b),out=document.getElementById('fusion-result');if(!a||!b||!out)return;
    fusion=f;
    out.innerHTML='<article class="culture-fusion">'+fusionArt(a,b)+'<div class="fusion-art" aria-hidden="true"><img src="gallery-art/'+esc(a.id)+'.svg" alt=""><b>＋</b><img src="gallery-art/'+esc(b.id)+'.svg" alt=""></div><small>FICTIONAL MEME</small><h4>'+esc(f.title)+'</h4><p>'+esc(f.text)+'</p>'+
      '<button type="button" data-fusion-save>'+esc(tr('作品を保存','Save creation'))+'</button> <button type="button" data-fuse>'+esc(tr('別案を錬成','Remix'))+'</button></article>';
  }
  function drawSaved(){const box=document.getElementById('fusion-saved');if(box)box.innerHTML=saved.length?'<h4>'+esc(tr('保存した作品','Saved creations'))+'</h4>'+saved.map((f,i)=>'<p><button type="button" data-fusion-open="'+i+'">'+esc(f.title)+'</button> <button type="button" data-fusion-remove="'+i+'">'+esc(tr('削除','Remove'))+'</button></p>').join(''):'';}
  function saveFusions(){try{localStorage.setItem('memehall-fusions-v1',JSON.stringify(saved));}catch{}drawSaved();}
  document.addEventListener('change',e=>{
    if(!ctx)return;
    if(e.target.id==='culture-year'){awardYear=e.target.value;awards(!!globalThis.cultureFeedLoaded);}
    if(e.target.id==='culture-mode'){mode=e.target.value;awards(!!globalThis.cultureFeedLoaded);}
  });
  document.addEventListener('input',e=>{if(e.target.id==='culture-nominee-search')nominees();});
  document.addEventListener('click',async e=>{
    const b=e.target.closest?.('[data-culture-category],[data-culture-level],[data-culture-vote],[data-culture-next],[data-culture-skip],[data-fuse],[data-fusion-save],[data-fusion-remove],[data-fusion-open],[data-note-remove],[data-culture-copy]');if(!b||!ctx)return;
    if(b.dataset.cultureCategory){category=b.dataset.cultureCategory;awards(!!globalThis.cultureFeedLoaded);}
    if(b.dataset.cultureLevel){levelFilter=b.dataset.cultureLevel;drawConservation();}
    if(b.hasAttribute('data-culture-vote')){
      const nominee=document.getElementById('culture-nominee')?.value,out=document.getElementById('culture-vote-output');if(!nominee||!out)return;
      const code='MEMEHALL-ANNUAL/1 '+JSON.stringify({year:awardYear,category,id:nominee});
      out.innerHTML='<textarea readonly>'+esc(code)+'</textarea><button type="button" data-culture-copy>'+esc(tr('コピー','Copy'))+'</button> <a href="https://github.com/pyonsia04-prog/memehalloffame/issues/1" target="_blank" rel="noopener">'+esc(tr('GitHub に投稿 ↗','Post on GitHub ↗'))+'</a><p role="status"></p>';
    }
    if(b.hasAttribute('data-culture-copy')){const out=b.parentElement;try{await navigator.clipboard.writeText(out.querySelector('textarea').value);out.querySelector('[role=status]').textContent=tr('コピーしました。GitHub に貼り付けてください。','Copied. Paste it into GitHub.');}catch{out.querySelector('textarea').select();}}
    if(b.hasAttribute('data-culture-skip')){answer={score:0};drawAppraisal();}
    if(b.hasAttribute('data-culture-next')){currentQuestion++;if(currentQuestion>=order.length)shuffle();answer=null;drawAppraisal();}
    if(b.hasAttribute('data-fuse'))fuse();
    if(b.hasAttribute('data-fusion-save')&&fusion){saved=[fusion,...saved].slice(0,30);saveFusions();globalThis.MemeBadgeExpansion?.mark('fusion',[fusion.a,fusion.b].sort().join(':'));b.disabled=true;}
    if(b.dataset.fusionRemove!==undefined){saved.splice(Number(b.dataset.fusionRemove),1);saveFusions();}
    if(b.dataset.fusionOpen!==undefined&&saved[Number(b.dataset.fusionOpen)]){showFusion(saved[Number(b.dataset.fusionOpen)]);document.getElementById('fusion-result')?.scrollIntoView({block:'nearest'});}
    if(b.dataset.noteRemove){notes=notes.filter(n=>n.key!==b.dataset.noteRemove);saveNotes();drawNotes();}
  });
  document.addEventListener('submit',e=>{
    const f=e.target;
    if(f.id==='culture-answer'){e.preventDefault();const v=new FormData(f),q=questions[order[currentQuestion]],item=id(q[0]);
      answer={score:Number(Number(v.get('decade'))===Math.floor(q[1]/10)*10)+Number(v.get('origin')===q[2])+Number(item.genres.includes(v.get('genre')))};globalThis.MemeBadgeExpansion?.mark('appraisal',q[0]);drawAppraisal();}
    if(f.id==='culture-observation'){e.preventDefault();const v=new FormData(f);let url;try{url=new URL(String(v.get('url')));if(!['http:','https:'].includes(url.protocol))return;}catch{return;}
      notes.unshift({key:String(Date.now()),id:String(v.get('id')),url:url.href,note:String(v.get('note')).slice(0,200)});saveNotes();globalThis.MemeBadgeExpansion?.mark('observation',String(v.get('id')));f.reset();drawNotes();}
  });
  function mounted(){drawAppraisal();drawConservation();drawSaved();}
  return {annualPanel,awards,conservation,appraisal,alchemy,mounted,drawConservation};
})();
