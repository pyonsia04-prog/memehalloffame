(() => {
  const root=document.getElementById('community');
  if(!root)return;
  const $=id=>document.getElementById(id);
  const links=[...root.querySelectorAll('[data-hub-link]')];
  const panels=[...root.querySelectorAll('[data-hub-panel]')];
  const destinations=new Set(links.map(a=>a.dataset.hubLink));
  const byId=new Map((window.memeEntries||[]).map(e=>[e.id,e]));
  const today=()=>new Date(Date.now()+9*3600000).toISOString().slice(0,10);
  const read=()=>{
    try{return JSON.parse(localStorage.getItem('memehall-community-v1')||'{}')||{};}
    catch{return {};}
  };
  function activate(){
    const hash=decodeURIComponent(location.hash.slice(1));
    let selected=destinations.has(hash)?hash:'community';
    if(hash==='community-home')selected='community';
    for(const panel of panels)panel.hidden=panel.dataset.hubPanel!==selected;
    for(const link of links){
      if(link.dataset.hubLink===selected)link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    if(destinations.has(hash)&&hash!=='community')requestAnimationFrame(()=>$(hash)?.scrollIntoView({block:'start'}));
  }
  function element(tag,text,cls){
    const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;
  }
  function timestamp(r){
    if(Number.isFinite(r.at))return r.at;
    const parts=String(r.date||'').match(/\d+/g);
    return parts&&parts.length>=3?Date.UTC(+parts[0],+parts[1]-1,+parts[2]):0;
  }
  function activity(p){
    return [
      ...(p.rounds||[]).map(r=>({...r,kind:'quiz',title:(r.challenge?'今日のクイズ':'クイズ')+' ・ '+r.score+' / '+(r.total||10)+' 問正解'})),
      ...(p.votes||[]).filter(r=>byId.has(r.id)).map(r=>({...r,kind:'vote',title:r.type+'投票 ・ '+byId.get(r.id).name})),
      ...(p.requests||[]).map(r=>({...r,kind:'request',title:r.kind==='submitted'?'申請送信（自己申告）':'申請フォームを開いた'}))
    ].sort((a,b)=>timestamp(b)-timestamp(a));
  }
  function fillList(id,items){
    const list=$(id);list.replaceChildren();
    if(!items.length){list.append(element('li','記録はまだありません。','community-item'));return;}
    for(const item of items){
      const li=element('li',undefined,'community-item hub-activity-item');
      li.append(element('span',item.title),element('time',String(item.date||'')));list.append(li);
    }
  }
  function render(){
    const p=read(),rounds=Array.isArray(p.rounds)?p.rounds:[],favorites=Array.isArray(p.favorites)?p.favorites:[];
    const best=Math.max(0,...rounds.map(r=>Number(r.score)||0));
    const total=rounds.reduce((n,r)=>n+(Number(r.total)||10),0);
    const correct=rounds.reduce((n,r)=>n+(Number(r.score)||0),0);
    const streak=Math.max(0,...rounds.map(r=>Number(r.streak)||0));
    $('quiz-stats').textContent=rounds.length?'完走 '+rounds.length+' 回 ・ 累計 '+correct+' / '+total+' 問 ・ 最大 '+streak+' 連続正解':'まだクイズの記録はありません。';
    const recommendations=$('hub-recommendations');recommendations.replaceChildren();
    const favoriteGenres=new Set(favorites.flatMap(id=>byId.get(id)?.genres||[]));
    const candidates=[...byId.values()].filter(e=>!favorites.includes(e.id));
    const related=candidates.filter(e=>e.genres.some(g=>favoriteGenres.has(g)));
    const pool=related.length>=3?related:candidates;
    const day=Math.floor(Date.parse(today()+'T00:00:00Z')/86400000);
    for(let i=0;i<Math.min(3,pool.length);i++){
      const e=pool[(day*7919+i*Math.max(1,Math.floor(pool.length/3)))%pool.length];
      const button=element('button',e.name+' ・ '+e.genres.join(' / '));button.type='button';
      button.addEventListener('click',()=>document.dispatchEvent(new CustomEvent('community-open-comments',{detail:{id:e.id}})));
      recommendations.append(button);
    }
    if(!recommendations.children.length)recommendations.append(element('p','すべてお気に入りに登録済みです。'));
    const stats=$('hub-stats');stats.replaceChildren();
    for(const [value,label,href] of [
      [favorites.length,'お気に入り','#personal-profile'],
      [rounds.length,'クイズ完走','#meme-quiz'],
      [(p.earned||[]).length,'獲得バッジ','#badge-catalog'],
      [best,'最多正解数','#community-activity']
    ]){
      const a=element('a',undefined,'hub-stat');a.href=href;
      a.append(element('strong',String(value)),element('span',label));stats.append(a);
    }
    const complete=rounds.find(r=>r.challenge&&r.date===today());
    $('daily-quiz-status').textContent=complete?'本日の記録 ・ '+complete.score+' / 5 問正解':'本日のチャレンジは未完走です。';
    $('daily-quiz-start').disabled=!!complete;
    $('daily-quiz-start').textContent=complete?'本日は完走済み':'今日の5問に挑戦';
    const all=activity(p);fillList('hub-recent',all.slice(0,4));
    const filter=$('activity-filter').value||'all';
    fillList('activity-list',all.filter(r=>filter==='all'||r.kind===filter).slice(0,100));
  }
  $('activity-filter').addEventListener('change',render);
  $('daily-quiz-start').addEventListener('click',()=>{
    location.hash='meme-quiz';activate();
    document.dispatchEvent(new CustomEvent('community-daily-quiz'));
  });
  root.classList.add('hub-ready');
  window.addEventListener('hashchange',activate);
  window.addEventListener('storage',render);
  document.addEventListener('community-profile-updated',render);
  activate();render();setInterval(render,60000);
})();
