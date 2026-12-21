(() => {
  const entries=window.memeEntries || [];
  const byId=new Map(entries.map(e=>[e.id,e]));
  const $=id=>document.getElementById(id);
  const issue='https://github.com/pyonsia04-prog/memehalloffame/issues/1';
  const api='https://api.github.com/repos/pyonsia04-prog/memehalloffame/issues/1/comments';
  const prefix='MEMEHALL-COMMUNITY/1 ';
  const owner='pyonsia04-prog';
  const storageKey='memehall-community-v1';
  const empty=()=>({name:'',favorites:[],votes:[],requests:[],rounds:[],earned:[],activities:[]});
  function normalize(value){
    const p=empty();
    if(!value || typeof value!=='object') return p;
    p.name=String(value.name||'').slice(0,30);
    p.earned=Array.isArray(value.earned)?value.earned.filter(id=>typeof id==='string'):[];
    p.activities=Array.isArray(value.activities)?value.activities.filter(a=>a&&['appraisal','fusion','map','image','observation'].includes(a.type)&&typeof a.key==='string'&&typeof a.date==='string').slice(-3000):[];
    p.favorites=Array.isArray(value.favorites)?[...new Set(value.favorites.filter(id=>byId.has(id)))]:[];
    p.votes=Array.isArray(value.votes)?value.votes.filter(v=>v&&byId.has(v.id)&&['人気','月間'].includes(v.type)).slice(-500):[];
    p.requests=Array.isArray(value.requests)?value.requests.filter(v=>v&&typeof v.date==='string').slice(-200):[];
    p.rounds=Array.isArray(value.rounds)?value.rounds.filter(r=>r&&Number.isInteger(r.score)&&r.score>=0&&r.score<=(r.total||10)&&[5,10,15,20].includes(r.total||10)&&typeof r.date==='string').slice(-500).map(r=>({
      score:r.score,total:r.total||10,date:r.date,challenge:r.challenge===true,at:Number.isFinite(r.at)?r.at:undefined,mode:['mixed','origin','genre','boolean','picture'].includes(r.mode)?r.mode:'legacy',
      difficulty:['easy','normal','hard'].includes(r.difficulty)?r.difficulty:'normal',streak:Number.isInteger(r.streak)?Math.max(0,Math.min(r.streak,r.total||10)):0,
      types:Array.isArray(r.types)?r.types.filter(t=>['origin','genre','boolean','picture'].includes(t)):[]
    })):[];
    return p;
  }
  let profile=empty();
  try{profile=normalize(JSON.parse(localStorage.getItem(storageKey)||'null'));}catch{}
  function save(){
    try{localStorage.setItem(storageKey,JSON.stringify(profile));}
    catch{ $('community-notice').textContent='ブラウザーに保存できませんでした。'; }
    renderProfile(); updateFavoriteButtons(); document.dispatchEvent(new Event("community-profile-updated"));
  }
  function node(tag,text,cls){
    const n=document.createElement(tag);
    if(text!==undefined) n.textContent=text;
    if(cls) n.className=cls;
    return n;
  }
  function action(text,fn){
    const b=node('button',text);b.type='button';b.addEventListener('click',fn);return b;
  }
  function link(text,url){
    const a=node('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
  }
  function notice(text){$('community-notice').textContent=text;}
  function favorite(id){
    if(!byId.has(id)) return;
    profile.favorites=profile.favorites.includes(id)?profile.favorites.filter(x=>x!==id):[...profile.favorites,id];
    save();
  }
  function updateFavoriteButtons(){
    document.querySelectorAll('[data-favorite-id]').forEach(b=>{
      const on=profile.favorites.includes(b.dataset.favoriteId);
      b.textContent=on?'★ お気に入り済み':'☆ お気に入り';
      b.setAttribute('aria-pressed',String(on));
    });
  }
  function badgeDefinitions(p){
    const rounds=p.rounds;
    const best=Math.max(0,...rounds.map(r=>r.score));
    const total=rounds.reduce((n,r)=>n+r.score,0);
    const streak=Math.max(0,...rounds.map(r=>r.streak||0));
    const perfect=rounds.filter(r=>r.score===(r.total||10));
    const types=new Set(rounds.flatMap(r=>r.types||[])).size;
    const modes=new Set(rounds.map(r=>r.mode||'legacy').filter(m=>m!=='legacy')).size;
    const days=new Set(rounds.map(r=>r.date)).size;
    const genres=new Set(p.favorites.flatMap(id=>byId.get(id)?.genres||[])).size;
    const submitted=p.requests.filter(r=>r.kind==='submitted').length;
    return [
      ['collector','収集家','☆','お気に入りを1件登録する',p.favorites.length,1,'お気に入り'],
      ['collection5','コレクター','◇','お気に入りを5件登録する',p.favorites.length,5,'お気に入り'],
      ['collection10','図鑑コレクター','◆','お気に入りを10件登録する',p.favorites.length,10,'お気に入り'],
      ['collection25','収蔵マニア','✦','お気に入りを25件登録する',p.favorites.length,25,'お気に入り'],
      ['collection50','収蔵の達人','♛','お気に入りを50件登録する',p.favorites.length,50,'お気に入り'],
      ['genre3','ジャンル探訪','◈','お気に入りに3ジャンルを含める',genres,3,'お気に入り'],
      ['genre6','ジャンル横断','⬡','お気に入りに6ジャンルを含める',genres,6,'お気に入り'],
      ['quiz','クイズ参加','?','クイズを1回完走する',rounds.length,1,'クイズ'],
      ['quizRounds','クイズ常連','♜','クイズを5回完走する',rounds.length,5,'クイズ'],
      ['quiz15','クイズ研究員','♟','クイズを15回完走する',rounds.length,15,'クイズ'],
      ['quiz30','クイズ博士','♛','クイズを30回完走する',rounds.length,30,'クイズ'],
      ['quiz5','クイズ通','◎','1回のクイズで5問以上正解する',best,5,'クイズ'],
      ['quiz10','クイズ満点','★','1回のクイズで全問正解する',perfect.length,1,'クイズ'],
      ['perfect20','満点王','♕','20問クイズで全問正解する',perfect.filter(r=>r.total===20).length,1,'クイズ'],
      ['total25','正解メモ','✎','累計25問正解する',total,25,'クイズ'],
      ['total100','正解コレクター','✧','累計100問正解する',total,100,'クイズ'],
      ['total300','正解の達人','✺','累計300問正解する',total,300,'クイズ'],
      ['streak3','三連続','③','3問連続で正解する',streak,3,'クイズ'],
      ['streak5','五連続','⑤','5問連続で正解する',streak,5,'クイズ'],
      ['streak10','十連続','⑩','10問連続で正解する',streak,10,'クイズ'],
      ['types3','三種のクイズ','△','3種類の出題形式を経験する',types,3,'クイズ'],
      ['modes3','挑戦者','♧','3種類のモードで完走する',modes,3,'クイズ'],
      ['hard','難問挑戦','⚑','難しいで1回完走する',rounds.filter(r=>r.difficulty==='hard').length,1,'クイズ'],
      ['days3','三日学習','☀','3日分のクイズ記録を残す',days,3,'クイズ'],
      ['days7','一週間学習','☼','7日分のクイズ記録を残す',days,7,'クイズ'],
      ['vote','投票参加','✓','人気投票を1回記録する',p.votes.length,1,'投票・申請'],
      ['vote5','投票常連','✦','投票を5回記録する',p.votes.length,5,'投票・申請'],
      ['vote20','投票の達人','✸','投票を20回記録する',p.votes.length,20,'投票・申請'],
      ['daily1','今日の挑戦','☀','今日のクイズを1回完走する',rounds.filter(r=>r.challenge).length,1,'クイズ'],
      ['daily3','三日チャレンジ','☼','今日のクイズを3日分完走する',new Set(rounds.filter(r=>r.challenge).map(r=>r.date)).size,3,'クイズ'],
      ['daily7','七日チャレンジ','✴','今日のクイズを7日分完走する',new Set(rounds.filter(r=>r.challenge).map(r=>r.date)).size,7,'クイズ'],
      ['picture','絵解き入門','▧','イラストクイズを1回完走する',rounds.filter(r=>r.mode==='picture').length,1,'クイズ'],
      ['picture10','絵解き名人','▣','イラストクイズで10問正解する',Math.max(0,...rounds.filter(r=>r.mode==='picture').map(r=>r.score)),10,'クイズ'],
      ['request','リクエスト参加','✉','申請送信を履歴に記録する',submitted,1,'投票・申請']
    ].map(([id,name,icon,condition,current,target,category])=>({id,name,icon,condition,current,target,category}))
      .concat(globalThis.MemeBadgeExpansion?.definitions(p,entries)||[]);
  }

  function renderBadges(){
    const definitions=badgeDefinitions(profile);
    const previous=new Set(profile.earned);
    for(const b of definitions)if(b.current>=b.target)previous.add(b.id);
    const earned=definitions.filter(b=>previous.has(b.id));
    const ids=earned.map(b=>b.id);
    if(JSON.stringify(ids)!==JSON.stringify(profile.earned)){
      profile.earned=ids;try{localStorage.setItem(storageKey,JSON.stringify(profile));}catch{}
    }
    $('profile-badges').textContent=earned.map(b=>b.name).join(' ・ ')||'まだありません';
    $('badge-count').textContent=earned.length+' / '+definitions.length+' 個獲得';
    const list=$('badge-list');list.replaceChildren();
    for(const b of definitions){
      const unlocked=previous.has(b.id);
      const item=node('li',undefined,'badge-card'+(unlocked?' is-earned':''));item.dataset.category=b.category;item.dataset.earned=String(unlocked);
      const icon=node('span',b.icon,'badge-icon');icon.setAttribute('aria-hidden','true');
      const body=node('div');body.append(node('strong',b.name),node('p',b.condition),node('span',unlocked?'獲得済み':'未獲得 ・ '+Math.min(b.current,b.target)+' / '+b.target,'badge-state'));
      const progress=node('progress');progress.max=b.target;progress.value=unlocked?b.target:Math.min(b.current,b.target);progress.setAttribute('aria-label',b.name+'の獲得進捗');body.append(progress);
      item.append(icon,body);list.append(item);
    }
    filterBadges();
  }
  function filterBadges(){
    const category=$('badge-category').value||'all',status=$('badge-status').value||'all',query=$('badge-search').value.trim().toLowerCase();
    let count=0;
    for(const item of $('badge-list').children){
      const visible=(category==='all'||item.dataset.category===category)&&(status==='all'||item.dataset.earned===status)&&(!query||item.textContent.toLowerCase().includes(query));
      item.hidden=!visible;if(visible)count++;
    }
    $('badge-filter-count').textContent=count+'種類を表示';
  }
  for(const id of ['badge-category','badge-status'])$(id).addEventListener('change',filterBadges);
  $('badge-search').addEventListener('input',filterBadges);
  $('badge-filters').hidden=false;
  document.addEventListener('meme-achievement-action',event=>{
    const {type,key}=event.detail||{};
    if(!['appraisal','fusion','map','image','observation'].includes(type)||typeof key!=='string')return;
    const date=new Date(Date.now()+9*3600000).toISOString().slice(0,10),token=key.slice(0,120)+'|'+date;
    if(profile.activities.some(a=>a.type===type&&a.key===token))return;
    profile.activities.push({type,key:token,date});profile.activities=profile.activities.slice(-3000);save();
  });
  function renderProfile(){
    $('profile-name').value=profile.name;
    renderBadges();
    const fav=$('profile-favorites');fav.replaceChildren();
    for(const id of profile.favorites){
      const li=node('li',byId.get(id).name+' ');
      li.append(action('解除',()=>favorite(id)));fav.append(li);
    }
    if(!profile.favorites.length) fav.append(node('li','まだありません'));
    filterFavorites();
    const history=$('profile-history');history.replaceChildren();
    for(const v of profile.votes.slice().reverse()){
      history.append(node('li',v.type+'投票 ・ '+byId.get(v.id).name+' ・ '+String(v.date||'')));
    }
    for(const r of profile.requests.slice().reverse()) history.append(node('li',(r.kind==='submitted'?'申請送信（自己申告）':'申請フォームを開いた')+' ・ '+r.date));
    if(!profile.votes.length&&!profile.requests.length) history.append(node('li','まだありません'));
  }
  function filterFavorites(){
    const q=$('profile-favorite-search').value.trim().toLowerCase();let count=0;
    for(const item of $('profile-favorites').children){const show=item.textContent.toLowerCase().includes(q);item.hidden=!show;if(show)count++;}
    $('favorite-filter-count').textContent=profile.favorites.length?count+' / '+profile.favorites.length+' 件':'0 件';
  }
  $('profile-favorite-search').addEventListener('input',filterFavorites);
  $('profile-save').addEventListener('click',()=>{
    profile.name=$('profile-name').value.trim().slice(0,30);save();notice('プロフィールを保存しました。');
  });
  $('profile-export').addEventListener('click',()=>{
    const url=URL.createObjectURL(new Blob([JSON.stringify(profile,null,2)],{type:'application/json'}));
    const a=node('a');a.href=url;a.download='memehall-profile.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  $('profile-import').addEventListener('change',async event=>{
    const file=event.target.files[0];if(!file)return;
    try{
      const data=JSON.parse(await file.text());
      if(!data||!Array.isArray(data.favorites)||!Array.isArray(data.rounds)) throw Error();
      if(!confirm('現在のブラウザーの記録を読み込んだ内容に置き換えますか？')) return;
      profile=normalize(data);save();notice('プロフィールを読み込みました。');
    }catch{notice('プロフィールファイルを読み込めませんでした。');}
    finally{event.target.value='';}
  });
  document.addEventListener('meme-vote-saved',event=>{
    const id=event.detail.id;
    if(byId.has(id)&&!profile.votes.some(v=>v.id===id&&v.type==='人気')){
      profile.votes.push({id,type:'人気',at:Date.now(),date:new Date().toLocaleDateString('ja-JP')});save();
    }
  });
  document.querySelector('#request').addEventListener('click',event=>{
    if(event.target.closest('a[href^="https://docs.google.com/forms"],a[href^="https://forms.gle"]')){
      profile.requests.push({kind:'opened',at:Date.now(),date:new Date().toLocaleDateString('ja-JP')});save();
    }
    if(event.target.closest('#request-record')){
      profile.requests.push({kind:'submitted',at:Date.now(),date:new Date().toLocaleDateString('ja-JP')});save();
      notice('申請の送信記録をプロフィールに追加しました。');
    }
  });
  function dayKey(){
    return new Date(Date.now()+9*3600000).toISOString().slice(0,10);
  }
  let displayedDay='';
  function daily(){
    const day=dayKey();if(day===displayedDay||!entries.length)return;
    displayedDay=day;
    const n=Math.floor(Date.parse(day+'T00:00:00Z')/86400000);
    const e=entries[((n*7919)%entries.length+entries.length)%entries.length];
    $('daily-date').textContent=day+' ・ 今日のミーム';
    $('daily-name').textContent=e.name;
    $('daily-description').textContent=e.description;
    $('daily-genres').textContent=e.genres.join(' ・ ');
    $('daily-favorite').dataset.favoriteId=e.id;
    $('daily-favorite').onclick=()=>favorite(e.id);
    $('daily-comment').onclick=()=>openComments(e.id);
    updateFavoriteButtons();
  }
  let questions=[],index=0,score=0,answered=false,finished=false,streak=0,bestStreak=0,session={},review=[];
  const settingIds=['quiz-mode','quiz-difficulty','quiz-count'];
  function setQuizSettings(disabled){for(const id of settingIds)$(id).disabled=disabled;}
  function startQuiz(daily=false){
    if(daily===true&&profile.rounds.some(r=>r.challenge&&r.date===dayKey())){notice("今日のクイズは完走済みです。");return;}
    session={
      mode:$('quiz-mode').value||'mixed',
      difficulty:$('quiz-difficulty').value||'normal',
      count:Number($('quiz-count').value)||10,challenge:daily===true,day:dayKey()
    };
    if(session.challenge){session.mode='mixed';session.difficulty='normal';session.count=5;$('quiz-mode').value='mixed';$('quiz-difficulty').value='normal';$('quiz-count').value='5';}
    questions=globalThis.MemeQuiz.create(entries,session.mode,session.difficulty,session.count,session.challenge?Number(dayKey().replaceAll('-','')):undefined);
    index=0;score=0;streak=0;bestStreak=0;answered=false;finished=false;review=[];
    $('quiz-review-panel').hidden=true;$('quiz-review').replaceChildren();
    setQuizSettings(true);showQuestion();
  }
  function showQuestion(){
    const answers=$('quiz-answers');answers.replaceChildren();
    $('quiz-next').hidden=true;$('quiz-start').hidden=true;$('quiz-share').hidden=true;
    if(index>=questions.length){
      finished=true;
      $('quiz-progress').textContent='終了 ・ '+score+' / '+questions.length+' 問正解 ・ 最大連続正解 '+bestStreak;
      $('quiz-clue').textContent='結果と解説を確認できます。';$('quiz-art').replaceChildren();
      $('quiz-feedback').textContent='結果をプロフィールに保存しました。';
      profile.rounds.push({score,total:questions.length,mode:session.mode,difficulty:session.difficulty,streak:bestStreak,types:[...new Set(questions.map(q=>q.type))],challenge:session.challenge,at:Date.now(),date:session.challenge?session.day:dayKey()});
      profile.rounds=profile.rounds.slice(-500);save();
      const list=$('quiz-review');list.replaceChildren();
      for(const r of review)list.append(node('li',(r.correct?'○':'×')+' ・ '+r.prompt+'\n'+r.explanation,'community-item'));
      $('quiz-review-panel').hidden=false;
      $('quiz-start').hidden=false;$('quiz-start').textContent='もう一度挑戦';
      const ranked=session.mode==='mixed'&&session.difficulty==='normal'&&questions.length===10;
      $('quiz-share').hidden=!ranked;
      if(!ranked)$('quiz-feedback').textContent+=' ランキングへの公開はミックス・普通・10問で利用できます。';
      setQuizSettings(false);return;
    }
    answered=false;
    const q=questions[index];
    const labels={origin:'元ネタ当て',genre:'ジャンル当て',boolean:'○×クイズ'};
    $('quiz-progress').textContent=(index+1)+' / '+questions.length+' 問 ・ '+labels[q.type]+' ・ 正解 '+score+' ・ 連続 '+streak;
    $('quiz-clue').textContent=q.prompt;$('quiz-feedback').textContent='';
    $('quiz-art').innerHTML=q.art||'';$('quiz-art').hidden=!q.art;
    for(const option of q.options){
      const b=action(option,()=>{
        if(answered)return;answered=true;
        const correct=option===q.answer;
        if(correct){score++;streak++;bestStreak=Math.max(bestStreak,streak);}else streak=0;
        review.push({...q,correct});
        for(const button of answers.children){
          button.disabled=true;
          if(button.textContent===q.answer)button.classList.add('correct');
          else if(button.textContent===option)button.classList.add('incorrect');
        }
        $('quiz-feedback').textContent=(correct?'正解！ ':'不正解。正解は「'+q.answer+'」です。 ')+q.explanation;
        $('quiz-next').textContent=index===questions.length-1?'結果を見る':'次の問題';
        $('quiz-next').hidden=false;
      });
      answers.append(b);
    }
  }
  function updateQuizModes(){
    const picture=$('quiz-mode').value==='picture',count=$('quiz-count');
    for(const option of count.options)if(Number(option.value)>10)option.disabled=picture;
    if(picture&&Number(count.value)>10)count.value='10';
  }
  $('quiz-mode').addEventListener('change',updateQuizModes);updateQuizModes();
  document.addEventListener('community-daily-quiz',()=>startQuiz(true));
  $('quiz-start').addEventListener('click',startQuiz);
  $('quiz-next').addEventListener('click',()=>{if(answered){index++;showQuestion();}});
  $('quiz-share').addEventListener('click',()=>{if(finished)prepare({type:'score',score});});

  let records=[],loading=false,loaded=false;
  function prepare(record){
    $('publish-code').value=prefix+JSON.stringify(record);
    $('publish-box').hidden=false;
    $('publish-box').scrollIntoView({block:'center',behavior:'auto'});
  }
  $('publish-copy').addEventListener('click',async()=>{
    const field=$('publish-code');
    try{await navigator.clipboard.writeText(field.value);notice('コピーしました。GitHub のコメント欄に貼り付けて投稿してください。');}
    catch{field.focus();field.select();notice('選択した文章を手動でコピーしてください。');}
  });
  function parse(comment){
    const line=String(comment.body||'').split(/\r?\n/).find(l=>l.startsWith(prefix));
    if(!line||!comment.user||comment.updated_at!==comment.created_at)return null;
    try{
      const r=JSON.parse(line.slice(prefix.length));
      if(!['score','comment','report','hide','reply','reaction'].includes(r.type))return null;
      return {...r,author:comment.user.login,id:comment.id,url:comment.html_url};
    }catch{return null;}
  }
  async function refresh(){
    if(loading)return;loading=true;
    $('community-load-status').textContent='公開投稿を読み込み中…';
    try{
      let all=[];
      for(let page=1;page<=10;page++){
        const response=await fetch(api+'?per_page=100&page='+page);
        if(!response.ok)throw Error();
        const batch=await response.json();all.push(...batch);
        if(batch.length<100)break;
      }
      records=all.map(parse).filter(Boolean);loaded=true;renderShared();
      $('community-load-status').textContent='公開投稿を更新しました。';
    }catch{$('community-load-status').textContent='GitHub の投稿を取得できませんでした。時間をおいて再読み込みしてください。';}
    finally{loading=false;}
  }
  function renderShared(){
    const hidden=new Set(records.filter(r=>r.type==='hide'&&String(r.author).toLowerCase()===owner).map(r=>r.target));
    const ranking=new Map();
    for(const r of records.filter(r=>r.type==='score'&&Number.isInteger(r.score)&&r.score>=0&&r.score<=10)){
      const key=String(r.author).toLowerCase();
      if(!ranking.has(key)||ranking.get(key).score<r.score)ranking.set(key,r);
    }
    const rank=$('quiz-ranking');rank.replaceChildren();
    for(const r of [...ranking.values()].sort((a,b)=>b.score-a.score||a.author.localeCompare(b.author)).slice(0,20)){
      const li=node('li',r.author+' ・ '+r.score+' / 10');rank.append(li);
    }
    if(!rank.children.length)rank.append(node('li','まだ公開された結果はありません。'));
    renderComments(hidden);
    const reports=$('report-list');reports.replaceChildren();
    for(const r of records.filter(r=>r.type==='report'&&Number.isSafeInteger(r.target)).slice(-30).reverse()){
      const li=node('li','投稿 #'+r.target+' ・ '+String(r.reason||'その他').slice(0,30)+(hidden.has(r.target)?' ・ 非表示':''));
      li.append(action('管理用コード',()=>prepare({type:'hide',target:r.target})));reports.append(li);
    }
    if(!reports.children.length)reports.append(node('li','通報はまだありません。'));
  }
  const requestedMeme=new URLSearchParams(location.search).get('meme');
  let selectedId=byId.has(requestedMeme)?requestedMeme:(entries[0]?.id||'');
  const draftKey='memehall-comment-drafts-v1';
  let drafts={};
  try{drafts=JSON.parse(localStorage.getItem(draftKey)||'{}')||{};}catch{}
  function restoreDraft(){
    $('comment-text').value=typeof drafts[selectedId]==='string'?drafts[selectedId].slice(0,400):'';
    $('draft-status').textContent=$('comment-text').value?'下書きを復元しました。':'下書きはミームごとにこのブラウザーへ保存されます。';
  }
  function saveDraft(){
    const value=$('comment-text').value.slice(0,400);
    if(value)drafts[selectedId]=value;else delete drafts[selectedId];
    try{localStorage.setItem(draftKey,JSON.stringify(drafts));$('draft-status').textContent=value?'下書きを保存しました。':'下書きはありません。';}
    catch{$('draft-status').textContent='下書きを保存できませんでした。';}
  }
  $('comment-text').addEventListener('input',saveDraft);
  $('draft-clear').addEventListener('click',()=>{$('comment-text').value='';saveDraft();});
  $('comment-link').addEventListener('click',async()=>{
    const url=new URL(location.href);url.searchParams.set('meme',selectedId);url.hash='community-comments';
    const field=$('comment-link-value');field.value=url.href;
    try{await navigator.clipboard.writeText(url.href);notice('共有リンクをコピーしました。');}
    catch{field.hidden=false;field.focus();field.select();notice('共有リンクを手動でコピーしてください。');}
  });
  for(const id of ['comment-search','comment-sort'])$(id).addEventListener(id==='comment-search'?'input':'change',()=>renderShared());

  function renderComments(hidden=new Set()){
    const list=$('meme-comments');list.replaceChildren();
    const query=$('comment-search').value.trim().toLowerCase();
    const comments=records.filter(r=>r.type==='comment'&&r.meme===selectedId&&typeof r.text==='string'&&!hidden.has(r.id)&&[r.text,r.author].join(' ').toLowerCase().includes(query));
    $('comment-count').textContent=loaded?comments.length+' 件の感想':'公開投稿を読み込み中です。';
    const ordered=$('comment-sort').value==='old'?comments:comments.slice().reverse();
    for(const r of ordered.slice(0,50)){
      const li=node('li',undefined,'community-item');
      li.append(node('strong',r.author),node('p',r.text.slice(0,400)));
      const controls=node('div',undefined,'community-actions');
      for(const emoji of ['👍','❤️','😂']){
        const authors=new Set(records.filter(x=>x.type==='reaction'&&x.target===r.id&&x.emoji===emoji).map(x=>String(x.author).toLowerCase()));
        controls.append(action(emoji+' '+authors.size,()=>prepare({type:'reaction',target:r.id,emoji})));
      }
      controls.append(action('返信を書く',()=>{
        const text=prompt('返信を入力してください。GitHub で公開されます。');
        if(text?.trim())prepare({type:'reply',target:r.id,text:text.trim().slice(0,300)});
      }));
      controls.append(link('元の投稿',r.url),action('通報',()=>{
        const reason=prompt('通報理由を入力してください。公開されるため個人情報は書かないでください。','不適切な内容');
        if(reason?.trim())prepare({type:'report',target:r.id,reason:reason.trim().slice(0,30)});
      }));
      li.append(controls);
      const replies=records.filter(x=>x.type==='reply'&&x.target===r.id&&typeof x.text==='string'&&!hidden.has(x.id));
      if(replies.length){
        const thread=node('ul',undefined,'community-list reply-list');
        for(const reply of replies.slice(-20)){
          const item=node('li',undefined,'community-item');
          item.append(node('strong',reply.author),node('p',reply.text.slice(0,300)));
          item.append(action('通報',()=>{
            const reason=prompt('公開される通報理由を入力してください。','不適切な内容');
            if(reason?.trim())prepare({type:'report',target:reply.id,reason:reason.trim().slice(0,30)});
          }));
          thread.append(item);
        }
        li.append(thread);
      }
      list.append(li);
    }
    if(!list.children.length)list.append(node('li',loaded?'コメントはまだありません。':'公開投稿を読み込んでください。'));
  }
  function openComments(id){
    if(!byId.has(id))return;
    selectedId=id;$('comment-meme').value=id;restoreDraft();renderShared();
    if(location.hash==='#community-comments')$('community-comments').scrollIntoView({block:'start'});else location.hash='community-comments';
    if(!loaded)refresh();
  }
  for(const e of entries){
    const option=node('option',e.name);option.value=e.id;$('comment-meme').append(option);
  }
  document.addEventListener('community-open-comments',event=>openComments(event.detail.id));
  $('comment-meme').value=selectedId;restoreDraft();
  $('comment-meme').addEventListener('change',event=>{selectedId=event.target.value;restoreDraft();renderShared();});
  $('comment-prepare').addEventListener('click',()=>{
    const text=$('comment-text').value.trim();
    if(!text){notice('コメントを入力してください。');return;}
    prepare({type:'comment',meme:selectedId,text:text.slice(0,400)});
  });
  $('community-refresh').addEventListener('click',refresh);
  function decorate(){
    document.querySelectorAll('#cards [data-card-id]').forEach(card=>{
      if(card.querySelector('.card-community-actions'))return;
      const id=card.dataset.cardId;if(!byId.has(id))return;
      const controls=node('div',undefined,'card-community-actions');
      const fav=action('☆ お気に入り',()=>favorite(id));fav.dataset.favoriteId=id;
      controls.append(fav,action('コメント・感想',()=>openComments(id)));card.append(controls);
    });
    updateFavoriteButtons();
  }
  new MutationObserver(decorate).observe($('cards'),{childList:true});
  decorate();renderProfile();daily();
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(items=>{
      if(items.some(item=>item.isIntersecting)){observer.disconnect();refresh();}
    },{rootMargin:'200px'});
    observer.observe($('community'));
  }
  setInterval(daily,60000);
})();
