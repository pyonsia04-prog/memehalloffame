/* Public culture dashboard. All classification uses external article views. */
globalThis.MemeConservation=(()=>{
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let filter='all',sort='decline',query='',page=0,config,language;
  const size=8;
  function classify(row){
    const months=(row.months||[]).slice().sort((a,b)=>a.month.localeCompare(b.month));
    if(months.length<24)return null;
    const recent=months.slice(-12).reduce((s,m)=>s+m.views,0);
    let peak=0,peakEnd='';
    for(let i=11;i<months.length-12;i++){
      const total=months.slice(i-11,i+1).reduce((s,m)=>s+m.views,0);
      if(total>peak){peak=total;peakEnd=months[i].month;}
    }
    if(!peak)return null;
    const drop=1-recent/peak,level=drop>=.8?'1':drop>=.6?'2':drop>=.4?'3':'0';
    const daily=(row.daily||[]).slice().sort((a,b)=>a.date.localeCompare(b.date));
    const last=daily.slice(-30),previous=daily.slice(-60,-30);
    const sum=a=>a.reduce((s,d)=>s+d.views,0);
    const time=s=>Date.UTC(+s.slice(0,4),+s.slice(4,6)-1,+s.slice(6,8));
    const consecutive=previous.length===30&&last.length===30&&[...previous,...last].every((d,i,a)=>!i||time(d.date)-time(a[i-1].date)===86400000);
    const change=consecutive&&sum(previous)>0?(sum(last)/sum(previous)-1):null;
    return {row,recent,peak,peakEnd,drop,level,last,change,month:months.at(-1).month};
  }
  function render(box,options){
    config=options;
    const lang=config.lang(),t=(ja,en)=>lang==='en'?en:ja;
    language=lang;
    const labels={'1':t('Ⅰ類・大幅減少','Class I · sharp decline'),'2':t('Ⅱ類・減少','Class II · decline'),'3':t('準絶滅・減少傾向','Watch · falling'),'0':t('基準未満・再注目','Below threshold / renewed')};
    const rows=(globalThis.MemeCultureData?.rows||[]).map(classify).filter(r=>r&&config.find(r.row.id));
    const data=globalThis.MemeCultureData||{};
    const stamp=data.collected?String(data.collected).slice(0,10):'—';
    const age=Date.now()-Date.parse(data.collected||'');
    const warning=Number.isFinite(age)&&age>3*86400000?t('更新が遅れています。前回取得した値を表示しています。','Refresh is delayed. Showing the last available values.'):
      data.updatedCount<data.totalCount?t('一部の記事は前回の取得値です。','Some articles use previously fetched values.'):'';
    box.innerHTML='<div class="conservation-dashboard">'+
      '<div class="cons-status"><span class="cons-live-dot"></span><div><strong>'+esc(t('毎日自動更新','Daily automatic refresh'))+'</strong><small>'+esc(t('最終取得','Last fetched'))+' '+esc(stamp)+' · '+esc(t('公開統計には約2日の遅れがあります','Public statistics may lag about two days'))+'</small>'+(warning?'<small role="status">'+esc(warning)+'</small>':'')+'</div></div>'+
      '<div class="cons-summary">'+['1','2','3','0'].map(k=>'<button type="button" class="cons-stat cons-level-'+k+'" data-cons-filter="'+k+'" aria-pressed="'+(filter===k)+'"><span>'+esc(labels[k])+'</span><strong>'+rows.filter(r=>r.level===k).length+'</strong><small>'+esc(t('件','entries'))+'</small></button>').join('')+'</div>'+
      '<div class="cons-controls"><label>'+esc(t('ミームを検索','Search memes'))+'<input type="search" data-cons-query placeholder="'+esc(t('名前で検索','Search by name'))+'" value="'+esc(query)+'"></label>'+
      '<label>'+esc(t('判定','Class'))+'<select data-cons-select>'+[['all',t('すべて','All')],...Object.entries(labels)].map(([k,l])=>'<option value="'+k+'" '+(filter===k?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label>'+
      '<label>'+esc(t('並び順','Sort'))+'<select data-cons-sort>'+[['decline',t('減少率が大きい順','Largest decline')],['recent',t('直近の閲覧数順','Most recent views')],['name',t('名前順','Name')]].map(([k,l])=>'<option value="'+k+'" '+(sort===k?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select></label></div>'+
      '<p class="cons-count" role="status" data-cons-count></p><div class="cons-grid" data-cons-grid></div><nav class="cons-pages" aria-label="'+esc(t('結果のページ','Result pages'))+'" data-cons-pages></nav>'+
      '<details class="cons-method"><summary>'+esc(t('判定方法とデータの注意点','Method and limitations'))+'</summary><p>'+esc(t('Wikipedia の記事閲覧数を文化的関心の参考値として使用します。過去の最高12か月と直近の完了月12か月を比較し、80%以上をⅠ類、60%以上をⅡ類、40%以上を準絶滅とします。直近30日とその前の30日の比較は日次の変化です。投稿数や実際の使用頻度は測定していません。記事のないミームは未判定です。','Wikipedia article views are a proxy for cultural attention. Compare the highest earlier 12-month period with the latest 12 completed months. Thresholds are 80%, 60% and 40%. The 30-day comparison is a separate short-term signal. Actual usage and posts are not counted; memes without articles remain unclassified.'))+'</p><a href="https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/getting-started.html" target="_blank" rel="noopener">Wikimedia Analytics ↗</a></details></div>';
    const dashboard=box.querySelector('.conservation-dashboard');
    dashboard.addEventListener('input',e=>{if(e.target.matches('[data-cons-query]')){query=e.target.value;page=0;draw(dashboard,rows,labels,t);}});
    dashboard.addEventListener('change',e=>{
      if(e.target.matches('[data-cons-select]'))filter=e.target.value;
      else if(e.target.matches('[data-cons-sort]'))sort=e.target.value;else return;
      page=0;sync(dashboard);draw(dashboard,rows,labels,t);
    });
    dashboard.addEventListener('click',e=>{
      const f=e.target.closest('[data-cons-filter]'),p=e.target.closest('[data-cons-page]');
      if(f){filter=filter===f.dataset.consFilter?'all':f.dataset.consFilter;page=0;sync(dashboard);draw(dashboard,rows,labels,t);}
      if(p&&!p.disabled){page=Number(p.dataset.consPage);draw(dashboard,rows,labels,t);dashboard.querySelector('[data-cons-count]').scrollIntoView({block:'nearest'});}
    });
    draw(dashboard,rows,labels,t);
  }
  function sync(d){d.querySelector('[data-cons-select]').value=filter;d.querySelectorAll('[data-cons-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.consFilter===filter)));}
  function draw(d,rows,labels,t){
    const list=rows.filter(r=>(filter==='all'||r.level===filter)&&config.find(r.row.id).name.toLowerCase().includes(query.trim().toLowerCase()));
    list.sort((a,b)=>sort==='name'?config.find(a.row.id).name.localeCompare(config.find(b.row.id).name,language):sort==='recent'?b.recent-a.recent:b.drop-a.drop);
    const pages=Math.max(1,Math.ceil(list.length/size));page=Math.min(page,pages-1);
    d.querySelector('[data-cons-count]').textContent=list.length+' '+t('件を表示','results')+' · '+(page+1)+' / '+pages;
    const format=n=>n.toLocaleString(language==='en'?'en-US':'ja-JP');
    d.querySelector('[data-cons-grid]').innerHTML=list.slice(page*size,(page+1)*size).map(r=>{
      const e=config.find(r.row.id),pct=Math.round(r.drop*100),short=r.change===null?null:Math.round(r.change*100);
      const max=Math.max(1,...r.last.map(x=>x.views));
      const freshness=r.row.updated?String(r.row.updated).slice(0,10):String(globalThis.MemeCultureData?.collected||'').slice(0,10);
      return '<article class="cons-card cons-level-'+r.level+'"><div class="cons-card-top"><span class="cons-tag">'+esc(labels[r.level])+'</span><small>'+esc(freshness)+'</small></div>'+
        '<h4><a href="'+esc(config.page(e))+'">'+esc(e.name)+'</a></h4><div class="cons-number"><strong>'+esc(pct>=0?'−'+pct+'%':'+'+Math.abs(pct)+'%')+'</strong><span>'+esc(t('過去最高の12か月比','vs. peak 12 months'))+'</span></div>'+
        '<p class="cons-comparison">'+format(r.peak)+' → '+format(r.recent)+' '+esc(t('閲覧','views'))+' <small>('+esc(r.peakEnd)+' / '+esc(r.month)+')</small></p>'+
        (short!==null?'<div class="cons-trend"><div><strong>'+esc(t('直近30日','Last 30 days'))+' '+(short>0?'+':'')+short+'%</strong><small>'+esc(t('前の30日比','vs. previous 30 days'))+'</small></div>'+
          '<div class="cons-bars" role="img" aria-label="'+esc(t('直近30日間の閲覧推移','Daily views over 30 days'))+'">'+r.last.map(x=>'<i title="'+esc(x.date)+' · '+x.views+'" style="height:'+Math.max(2,Math.round(30*x.views/max))+'px"></i>').join('')+'</div></div>':
          '<p class="cons-comparison">'+esc(t('連続した60日分のデータが不足しています','A complete 60-day series is unavailable'))+'</p>')+
        '<div class="cons-links"><a href="'+esc(r.row.article)+'" target="_blank" rel="noopener">Wikipedia ↗</a><a href="https://trends.google.com/trends/explore?date=today%205-y&amp;q='+encodeURIComponent(e.name)+'" target="_blank" rel="noopener">Google Trends ↗</a></div></article>';
    }).join('')||'<p class="cons-empty">'+esc(t('条件に合うミームはありません。','No matching memes.'))+'</p>';
    d.querySelector('[data-cons-pages]').innerHTML=pages>1?'<button type="button" data-cons-page="'+(page-1)+'" '+(page===0?'disabled':'')+'>‹ '+esc(t('前へ','Previous'))+'</button><span>'+(page+1)+' / '+pages+'</span><button type="button" data-cons-page="'+(page+1)+'" '+(page===pages-1?'disabled':'')+'>'+esc(t('次へ','Next'))+' ›</button>':'';
  }
  return {render,classify};
})();
