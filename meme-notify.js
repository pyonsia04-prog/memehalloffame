/* Mobile-friendly in-app updates and opt-in device notifications while open. */
globalThis.MemeNotify=(()=>{
  const key='memehall-updates-v1';
  let state={known:null,inbox:[],enabled:false},ctx,registration,started=false;
  try{state={...state,...JSON.parse(localStorage.getItem(key)||'{}')};}catch{}
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{}};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tr=(ja,en)=>ctx?.lang()==='en'?en:ja;
  const ios=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  const supported=()=>('Notification' in window)&&('serviceWorker' in navigator);
  async function worker(){
    if(!('serviceWorker' in navigator))return null;
    if(!registration)registration=await navigator.serviceWorker.register(new URL('atlas-worker.js',document.baseURI),{scope:new URL('./',document.baseURI).href});
    if(!registration.active)await navigator.serviceWorker.ready;
    return registration;
  }
  function message(text){const el=document.getElementById('notify-status');if(el)el.textContent=text;}
  function draw(){
    const box=document.getElementById('notify-inbox');if(!box)return;
    const unread=state.inbox.filter(x=>!x.read).length;
    box.innerHTML='<div class="notify-summary"><strong>'+esc(tr('新着','New'))+' '+unread+'</strong><button type="button" data-notify-read '+(unread?'':'disabled')+'>'+esc(tr('すべて既読にする','Mark all read'))+'</button></div>'+
      (state.inbox.length?'<ul>'+state.inbox.map(x=>'<li class="'+(x.read?'':'unread')+'"><a href="'+esc(ctx.page(x))+'">'+esc(x.name)+'</a> <small>'+esc(x.date)+'</small></li>').join('')+'</ul>':'<p>'+esc(tr('新着はまだありません。次回の追加時にここに表示します。','No updates yet. New entries will appear here.'))+'</p>');
  }
  function panel(c){
    ctx=c;
    queueMicrotask(draw);
    const permission=supported()?Notification.permission:'unsupported';
    const guide=ios()&&!standalone()?tr('iPhone・iPadでは Safari の共有メニューから「ホーム画面に追加」を選び、追加したアイコンから開いてください。iOS 16.4以降で端末通知を利用できます。','On iPhone or iPad, use Safari Share → Add to Home Screen and open the new icon. Device notifications require iOS 16.4 or later.'):
      tr('端末通知は対応ブラウザーで許可すると、サイトを開いている間に新着が見つかったときに表示されます。','On supported browsers, allow device notifications to show alerts when updates are found while the site is open.');
    return '<section class="atlas-panel media-panel" id="meme-notifications"><h3>'+esc(tr('新着ミーム通知','New meme alerts'))+'</h3><p>'+esc(tr('スマホでも使えるサイト内の新着一覧です。端末通知を使わなくても確認できます。','The in-site inbox works on mobile without device notification permission.'))+'</p>'+
      '<div class="notify-guide">'+esc(guide)+'</div><div class="atlas-controls">'+
      '<button type="button" data-notify-enable>'+esc(state.enabled&&permission==='granted'?tr('端末通知をテスト','Test device notification'):tr('端末通知を有効にする','Enable device notifications'))+'</button>'+
      (state.enabled?'<button type="button" data-notify-disable>'+esc(tr('端末通知を停止','Stop device notifications'))+'</button>':'')+
      '</div><p id="notify-status" role="status"></p><div id="notify-inbox"></div></section>';
  }
  async function show(names){
    if(!state.enabled||!supported()||Notification.permission!=='granted')return false;
    try{const reg=await worker();await reg.showNotification(tr('新着ミーム','New memes'),{body:names.join(' / '),icon:new URL('app-icon-192.png',document.baseURI).href});return true;}catch{return false;}
  }
  async function enable(){
    if(ios()&&!standalone()){message(tr('先にホーム画面に追加し、そのアイコンから開いてください。サイト内一覧は今すぐ使えます。','Add to Home Screen first, then open the icon. The in-site inbox is available now.'));return;}
    if(!supported()){message(tr('このブラウザーでは端末通知を利用できません。サイト内一覧をご利用ください。','Device notifications are unavailable here. Use the in-site inbox.'));return;}
    try{
      const permission=await Notification.requestPermission();
      if(permission!=='granted'){state.enabled=false;save();message(tr('通知が許可されていません。端末のブラウザー設定を確認してください。サイト内一覧は利用できます。','Permission was not granted. Check browser settings. The inbox remains available.'));return;}
      state.enabled=true;save();
      const ok=await show([tr('通知のテストです','This is a test')]);
      message(ok?tr('端末通知を表示しました。','Device notification displayed.'):tr('端末通知を表示できませんでした。サイト内一覧をご利用ください。','Could not display the device notification. Use the inbox.'));
      refreshPanel();
    }catch{message(tr('端末通知を利用できません。サイト内一覧をご利用ください。','Device notifications are unavailable. Use the inbox.'));}
  }
  function refreshPanel(){const b=document.querySelector('[data-notify-enable]');if(b)b.textContent=state.enabled?tr('端末通知をテスト','Test device notification'):tr('端末通知を有効にする','Enable device notifications');
    if(state.enabled&&!document.querySelector('[data-notify-disable]')&&b){const d=document.createElement('button');d.type='button';d.dataset.notifyDisable='';d.textContent=tr('端末通知を停止','Stop device notifications');b.after(d);}
  }
  function sync(items,c){
    ctx=c;
    const ids=items.map(e=>e.id);
    if(Array.isArray(state.known)){
      const prior=new Set(state.known),added=items.filter(e=>!prior.has(e.id));
      if(added.length){const date=new Date().toLocaleDateString(ctx.lang()==='en'?'en-US':'ja-JP');
        state.inbox=[...added.map(e=>({id:e.id,name:e.name,date,read:false})),...state.inbox].slice(0,200);
        if(state.enabled)show(added.slice(0,3).map(e=>e.name));
        const toast=document.createElement('div');toast.className='notify-toast';toast.setAttribute('role','status');
        toast.innerHTML='<a href="#meme-notifications">'+esc(tr('新着ミームを確認','View new memes'))+' · '+added.length+'</a><button type="button" data-notify-dismiss aria-label="Close">×</button>';document.body.append(toast);
      }
    }
    state.known=[...new Set([...(state.known||[]),...ids])];save();draw();
  }
  function start(items,c){
    sync(items,c);if(started)return;started=true;
    const refresh=async()=>{if(document.hidden)return;try{const r=await fetch(new URL('atlas-data.js',document.baseURI),{cache:'no-store'});if(r.ok){const text=await r.text(),match=/=\s*(\[[\s\S]*\])\s*;?\s*$/.exec(text);if(match){const list=JSON.parse(match[1]);if(Array.isArray(list))sync(list,c);}}}catch{}};
    document.addEventListener('visibilitychange',refresh);setInterval(refresh,15*60*1000);refresh();
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest?.('[data-notify-enable],[data-notify-disable],[data-notify-read],[data-notify-dismiss]');if(!b||!ctx)return;
    if(b.hasAttribute('data-notify-enable'))enable();
    if(b.hasAttribute('data-notify-disable')){state.enabled=false;save();b.remove();const a=document.querySelector('[data-notify-enable]');if(a)a.textContent=tr('端末通知を有効にする','Enable device notifications');message(tr('端末通知を停止しました。','Device notifications stopped.'));}
    if(b.hasAttribute('data-notify-read')){state.inbox.forEach(x=>x.read=true);save();draw();}
    if(b.hasAttribute('data-notify-dismiss'))b.parentElement.remove();
  });
  return {panel,start};
})();
