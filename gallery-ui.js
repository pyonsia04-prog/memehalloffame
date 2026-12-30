(() => {
  'use strict';
  if(document.body.dataset.memeId)return;
  const data=globalThis.MemeAtlasData||[],photos=globalThis.MemeGalleryPhotos||{},byId=new Map(data.map(e=>[e.id,e]));
  const mangaHall=document.body.dataset.mangaHall==='true';
  const hallName=mangaHall?'マンガ殿堂図鑑':'ミーム殿堂図鑑';
  const hallRoot=location.pathname.includes('/manga/')?location.pathname.replace(/manga\/.*$/,''):location.pathname.replace(/index\.html$/,'');
  const $=s=>document.querySelector(s);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons={
    grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    award:'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z',
    chart:'M4 20V5 M4 20h16 M8 16v-5 M12 16V7 M17 16V4',
    clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 3',
    chat:'M21 11a8 8 0 0 1-8 8H8l-5 3v-6a8 8 0 0 1-1-5 9 9 0 0 1 19 0z',
    tools:'M4 7h16 M4 17h16 M9 4v6 M15 14v6',
    mail:'M3 6h18v13H3z M3 7l9 7 9-7',
    list:'M8 5h13 M8 12h13 M8 19h13 M3 5h1 M3 12h1 M3 19h1',
    home:'M3 11l9-8 9 8v10h-6v-7H9v7H3z',
    globe:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2c-5 5-5 15 0 20 M12 2c5 5 5 15 0 20',
    compass:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M16 8l-3 6-5 2 3-6z',
    music:'M9 18V5l11-2v13 M9 9l11-2 M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    bell:'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M9 20h6',
    search:'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M15 15l6 6',
    moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',
    sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M19 5l-2 2 M7 17l-2 2'
  };
  const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
  const brand=mangaHall?'MHF/M':'MHF';
  const navItems=mangaHall?[
    ['#top','ホーム','home'],['#collection','マンガ図鑑','grid']
  ]:[
    ['#top','ホーム','home'],['#collection','ミーム図鑑','grid'],['#featured','公式殿堂','award'],
    ['#monthly-hall','月間殿堂','award'],['#ranking','ランキング','chart'],['#timeline','ミーム年表','clock'],
    ['#community','交流広場','chat'],['#world-meme-map','世界ミームマップ','globe'],['#hidden-discoveries','隠しミーム発見','compass'],
    ['#meme-image-search','画像から検索','search'],['#meme-audio','音声ライブラリ','music'],['#meme-notifications','新着通知','bell'],
    ['#annual-awards','年間ミーム大賞','award'],['#culture-conservation','絶滅危惧種','globe'],
    ['#meme-appraisal','ミーム鑑定団','list'],['#meme-alchemy','ミーム錬金術','compass'],
    ['#atlas-tools','図鑑ツール','tools'],['#request','掲載リクエスト','mail'],['#patch-notes','更新履歴','list']
  ];
  function navHtml(){return navItems.map(([href,label,i])=>'<a href="'+href+'" data-gallery-nav="'+href+'">'+icon(i)+'<span>'+label+'</span></a>').join('');}
  function cover(e,prefix=''){
    const p=photos[e.id],art=prefix+'gallery-art/'+encodeURIComponent(e.id)+'.svg';
    return {src:p?.local?prefix+p.local:art,art,kind:p?.local?(p.kind==='example'?'example':'related'):'art'};
  }
  function imageMarkup(e,prefix=''){
    const c=cover(e,prefix);
    return '<img src="'+esc(c.src)+'" data-art-fallback="'+esc(c.art)+'" alt="" loading="lazy" decoding="async">';
  }
  function decorate(){
    document.querySelectorAll('#cards .card[data-card-id]').forEach(card=>{
      const e=byId.get(card.dataset.cardId);if(!e||card.querySelector('.gallery-cover'))return;
      const c=cover(e,mangaHall?'../':'');figure=document.createElement('div');figure.className='gallery-cover';
      figure.innerHTML=imageMarkup(e)+'<span class="gallery-cover-label">'+({example:'代表画像',related:'関連資料',art:'図鑑イラスト'}[c.kind])+'</span>';
      card.prepend(figure);
      const p=photos[e.id];
      if(p?.local){
        const credit=document.createElement('div');credit.className='gallery-credit';
        credit.innerHTML='<a href="'+esc(p.page)+'" target="_blank" rel="noopener">'+esc(p.author)+'</a> · <a href="'+esc(p.licenseUrl)+'" target="_blank" rel="noopener">'+esc(p.license)+'</a>';
        card.insertBefore(credit,figure.nextSibling);
      }
    });
  }
  document.addEventListener('error',event=>{
    const img=event.target;
    if(img instanceof HTMLImageElement&&img.dataset.artFallback){const fallback=img.dataset.artFallback;delete img.dataset.artFallback;img.src=fallback;const label=img.parentElement.querySelector('.gallery-cover-label');if(label)label.textContent='図鑑イラスト';}
  },true);
  document.body.classList.add('gallery-home');
  const brandEl=$('header .brand');
  if(brandEl)brandEl.innerHTML='<span class="gallery-brand-mark gallery-brand-monogram" aria-hidden="true">'+brand+'</span><span>'+hallName+'<small>'+(mangaHall?'Manga archive':'Internet culture archive')+'</small></span>';
  const nav=$('header .nav-links');
  if(nav){nav.innerHTML=navHtml();nav.setAttribute('aria-label','アーカイブのナビゲーション');}
  const mobile=$('#atlas-mobile-nav nav');if(mobile)mobile.innerHTML=navHtml();
  const headerNav=$('header .nav');
  if(headerNav){
    const foot=document.createElement('div');foot.className='gallery-sidebar-foot';
    foot.innerHTML='<span class="gallery-status-dot"></span><span>公開アーカイブ<small>'+data.length+' 件の収蔵品</small></span>';
    headerNav.append(foot);
  }
  const main=$('main'),hero=$('.hero');
  if(main&&hero){
    const bar=document.createElement('div');bar.className='gallery-topbar wrap';
    bar.innerHTML='<details class="archive-switch"><summary><span>'+hallName+'</span><span aria-hidden="true">⌄</span></summary><div class="archive-switch-menu"><a href="'+esc(hallRoot)+'">MHF <span>ミーム殿堂図鑑</span>'+(mangaHall?'':' ✓')+'</a><a href="'+esc(hallRoot)+'manga/">MANGA <span>マンガ殿堂図鑑</span>'+(mangaHall?' ✓':'')+'</a></div></details><div class="gallery-breadcrumb"><span>ARCHIVE</span><i>/</i><strong>'+hallName+'</strong></div>'+
      '<div class="gallery-utilities"><button type="button" data-gallery-search>'+icon('search')+'<span>図鑑を検索</span><kbd>/</kbd></button>'+
      '<button type="button" class="gallery-theme" data-setting="theme" aria-label="配色を切り替える"></button></div>';
    main.prepend(bar);
    const title=hero.querySelector('h1');if(title)title.innerHTML=mangaHall?'マンガの名場面を、<br><span>図鑑に残す。</span>':'ミームの世界を、<br><span>画像で巡る。</span>';
    const kicker=hero.querySelector('.eyebrow');if(kicker)kicker.textContent=mangaHall?'Manga and comic archive':'Internet culture archive';
    const copy=hero.querySelector('.hero-copy');if(copy)copy.textContent=mangaHall?'漫画作品から広がった名台詞や名場面を、作品ごとに探せるアーカイブ。好きな場面の由来と広がりをたどれます。':'名場面からネットの名セリフまで。画像を眺めながら、ミームの元ネタと広がりをたどれます。';
    const actions=hero.querySelector('.actions');if(actions)actions.innerHTML=mangaHall?'<a class="button" href="#collection">収蔵品を見る <span aria-hidden="true">↗</span></a><a class="button secondary" href="#series-filter">作品から探す</a>':'<a class="button" href="#collection">画像で図鑑を見る <span aria-hidden="true">↗</span></a><a class="button secondary" href="#timeline">年表をたどる</a>';
    const poster=hero.querySelector('.poster');
    if(poster){
      const mosaic=document.createElement('div');mosaic.className='gallery-mosaic';
      mosaic.innerHTML=(mangaHall?data.slice(0,3).map(e=>e.id):['HOF-001','EX-03','EX-25']).map((id,i)=>{
        const e=byId.get(id);return e?'<a class="gallery-mosaic-tile tile-'+i+'" href="'+(mangaHall?'../':'')+'meme/'+esc(id)+'/">'+imageMarkup(e,mangaHall?'../':'')+'<span><small>'+['FEATURED','COMIC','TREND'][i]+'</small><strong>'+esc(e.name)+'</strong></span></a>':'';
      }).join('');
      poster.replaceWith(mosaic);
    }
    const collection=$('#collection'),tools=$('#atlas-tools');
    if(collection){hero.after(collection);if(tools)collection.after(tools);}
    if(mangaHall){
      document.body.classList.add('manga-hall');
      const stats=hero.querySelector('.hero-stats');if(stats)stats.innerHTML='<div><strong>'+data.length+'</strong><span>漫画ミーム</span></div><i></i><div><strong>'+new Set(data.map(e=>e.details?.manga).filter(Boolean)).size+'</strong><span>作品</span></div><i></i><div><strong>∞</strong><span>まだ増えます</span></div>';
      const heading=$('#collection .section-head h2');if(heading)heading.textContent='マンガ殿堂図鑑';
      const intro=$('#collection .section-head p');if(intro)intro.textContent='漫画作品の台詞や名場面から広がったミームを、作品名で探せます。';
      const titles=[...new Set(data.map(e=>e.details?.manga).filter(Boolean).filter(n=>n!=='その他・作品未分類'))].sort((a,b)=>a.localeCompare(b,'ja'));
      const select=document.createElement('label');select.id='series-filter';select.className='manga-series-filter';select.innerHTML='<span>作品から絞り込む</span><select aria-label="漫画作品から絞り込む"><option value="">すべての漫画作品</option>'+titles.map(n=>'<option value="'+esc(n)+'">'+esc(n)+'</option>').join('')+'<option value="__other">その他・作品未分類</option></select>';
      $('#atlas-quick-settings')?.after(select);
      select.querySelector('select').addEventListener('change',e=>{const search=$('#search');if(!search)return;search.value=e.target.value==='__other'?'':e.target.value;search.dispatchEvent(new Event('input',{bubbles:true}));if(e.target.value==='__other')document.querySelectorAll('#cards .card[data-card-id]').forEach(card=>{const entry=byId.get(card.dataset.cardId);card.hidden=!!entry?.details?.manga;});});
      for(const section of ['#rooms','#featured','#monthly-hall','#ranking','#request','#timeline','#community','#atlas-tools','#patch-notes','#about'])document.querySelector(section)?.setAttribute('hidden','');
    }
  }
  const theme=$('.gallery-theme');
  function updateTheme(){
    if(!theme)return;
    const dark=document.documentElement.dataset.atlasTheme==='dark';
    theme.dataset.value=dark?'light':'dark';theme.innerHTML=icon(dark?'sun':'moon');
    theme.title=dark?'ライトモード':'ダークモード';
  }
  updateTheme();new MutationObserver(updateTheme).observe(document.documentElement,{attributes:true,attributeFilter:['data-atlas-theme']});
  document.addEventListener('click',event=>{
    if(event.target.closest('[data-gallery-search]')){location.hash='collection';$('#search')?.focus();}
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.target.closest('input,textarea,select,[contenteditable]')){
      event.preventDefault();location.hash='collection';$('#search')?.focus();
    }
  });
  let scheduled=false;
  function activeNav(){
    scheduled=false;
    let current='#top',best=-Infinity;
    for(const [href] of navItems){
      const node=($(href));if(!node)continue;
      const y=node.getBoundingClientRect().top;
      if(y<=150&&y>best){best=y;current=href;}
    }
    document.querySelectorAll('[data-gallery-nav]').forEach(a=>{
      if(a.dataset.galleryNav===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
    });
  }
  const cards=$('#cards');if(cards)new MutationObserver(decorate).observe(cards,{childList:true,subtree:true});
  decorate();activeNav();
  addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(activeNav);}},{passive:true});
})();
