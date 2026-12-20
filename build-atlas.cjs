const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = __dirname;
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const start = html.indexOf('const entries = ') + 'const entries = '.length;
const end = html.indexOf('];', start) + 1;
const entries = vm.runInNewContext(html.slice(start, end));
const decode = s => s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n)));
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const timeline = new Map();
const aliases={'電話猫から現場猫へ':'EX-199','拳で抵抗する21歳':'EX-56','野々村議員の号泣会見':'EX-28','俺の勝ち（本田とじゃんけん）':'EX-29','バキバキ童貞':'EX-34','多摩川で、恋…したい♡':'EX-250'};
const normalize=s=>s.replace(/[！!（）()、・\s]/g,'').toLowerCase();
for (const m of html.matchAll(/<article class="era"[\s\S]*?<\/article>/g)) {
  const year = /class="era-year">([^<]+)/.exec(m[0])?.[1];
  const name = /<h3>([\s\S]*?)<\/h3>/.exec(m[0])?.[1];
  const kind = /class="era-kind">([^<]+)/.exec(m[0])?.[1];
  if (year && name) {
    const title=decode(name).trim();
    const match=aliases[title]||entries.find(e=>normalize(e.name)===normalize(title))?.id;
    const history=decode(/<p>([\s\S]*?)<\/p>/.exec(m[0])?.[1]||'');
    const url=decode(/class="timeline-source" href="([^"]+)"/.exec(m[0])?.[1]||'');
    if(match)timeline.set(match,{date:decode(year),dateKind:decode(kind||''),history,timelineSource:url});
  }
}
const supplemental={
  'HOF-001':{date:'2010 / 2013',dateKind:'写真の公開 / ミームの流行',history:'佐藤敦子さんの柴犬かぼすの写真をもとに、独特の英語表現を添えた画像が2013年ごろ世界へ広まった。',timelineSource:'https://knowyourmeme.com/sensitive/memes/doge'},
  'EX-88':{date:'2020',dateKind:'ミームの流行',history:'ガーナの葬儀で棺を運ぶ人々の踊りが、2020年に失敗映像と組み合わせた動画で世界に広まった。',timelineSource:'https://knowyourmeme.com/editorials/interviews/benjamin-aidoo-of-ghanas-dancing-pallbearers-shares-his-experience-with-inspiring-the-coffin-dance-meme'},
  'EX-90':{date:'1997',dateKind:'元のアニメの放送',history:'ポケモンのテレビアニメの一場面が、驚きを表すリアクション画像としてネットで広まった。',timelineSource:'https://knowyourmeme.com/editorials/guides/where-did-the-surprised-pikachu-come-from-the-infamous-pokemon-meme-explained'}
};
const data = entries.map(e=>({...e,date:'',dateKind:'',...timeline.get(e.id),...supplemental[e.id]}));
const photos=JSON.parse(fs.readFileSync(path.join(root,'gallery-photos.js'),'utf8').replace(/^globalThis.MemeGalleryPhotos = /,'').replace(/;\s*$/,''));
const site='https://pyonsia04-prog.github.io/memehalloffame/';
fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n'+
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  [site,...data.map(e=>site+'meme/'+encodeURIComponent(e.id)+'/')].map(url=>'  <url><loc>'+esc(url)+'</loc></url>').join('\n')+
  '\n</urlset>\n');
fs.writeFileSync(path.join(root,'atlas-data.js'),'globalThis.MemeAtlasData = '+JSON.stringify(data).replace(/</g,'\\u003c')+';\n');
for (const [i,e] of data.entries()) {
  const dir=path.join(root,'meme',e.id);
  fs.mkdirSync(dir,{recursive:true});
  const previous=data[(i+data.length-1)%data.length], next=data[(i+1)%data.length];
  const photo=photos[e.id], illustration='../../gallery-art/'+encodeURIComponent(e.id)+'.svg';
  const visual='<div class="gallery-detail-visual"><figure class="gallery-detail-image"><img src="../../'+esc(photo?.local||('gallery-art/'+e.id+'.svg'))+'" alt="'+esc(e.name)+'">'+
    '<figcaption>'+ (photo?esc(photo.kind==='example'?'代表画像':'関連資料')+' · '+esc(photo.subject)+'<br><a href="'+esc(photo.page)+'">'+esc(photo.author)+'</a> · <a href="'+esc(photo.licenseUrl)+'">'+esc(photo.license)+'</a>':'図鑑用オリジナルイラスト')+'</figcaption></figure>'+
    (photo?'<details><summary>図鑑用イラストを見る</summary><img src="'+esc(illustration)+'" alt=""></details>':'')+'</div>';
  const page='<!doctype html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<title>'+esc(e.name)+' | ミーム殿堂図鑑</title><meta name="description" content="'+esc(e.description)+'">'+
    '<link rel="stylesheet" href="../../atlas.css?v=3.1"><link rel="stylesheet" href="../../gallery-ui.css?v=4"><script defer src="../../atlas-data.js?v=3.1"></script><script defer src="../../atlas-en.js?v=3.1"></script><script defer src="../../quiz-art.js?v=2"></script><script defer src="../../gallery-photos.js?v=4"></script><script defer src="../../atlas.js?v=4"></script></head>'+
    '<body class="atlas-detail" data-meme-id="'+esc(e.id)+'"><main class="atlas-shell">'+
    '<a class="atlas-back" href="../../#collection">← ミーム図鑑に戻る</a>'+
    '<div id="atlas-detail-content"><div class="atlas-kicker">MEME ENCYCLOPEDIA / '+esc(e.id)+'</div><h1>'+esc(e.name)+'</h1>'+
    '<p>'+esc(e.label)+' ・ '+esc(e.genres.join(' / '))+'</p>'+visual+'<p>'+esc(e.description)+'</p>'+
    '<p>年表の記録　'+esc(e.date || '未確認')+' '+esc(e.dateKind)+'</p>'+
    (e.history?'<p>'+esc(e.history)+'</p>':'')+
    (e.timelineSource||e.source?'<p><a href="'+esc(e.timelineSource||e.source)+'">元ネタの参考資料 ↗</a></p>':'')+'</div>'+
    '<nav class="atlas-adjacent"><a href="../'+esc(previous.id)+'/">← '+esc(previous.name)+'</a><a href="../'+esc(next.id)+'/">'+esc(next.name)+' →</a></nav>'+
    '</main></body></html>';
  fs.writeFileSync(path.join(dir,'index.html'),page);
}
if (!html.includes('src="atlas.js?v=4"')) {
  html=html.replace('</head>','<link rel="stylesheet" href="atlas.css?v=3.1"></head>')
    .replace('</body>','<script src="atlas-data.js?v=3.1"></script>\n<script src="atlas.js?v=4"></script>\n</body>');
}
if (!html.includes('src="atlas-en.js?v=3.1"')) html=html.replace('<script src="atlas.js?v=4">','<script src="atlas-en.js?v=3.1"></script>\n<script src="atlas.js?v=4">');
if (!html.includes('Ver. 3.0')) html=html.replace('<article class="patch-entry"><div class="patch-version">Ver. 2.1',
  '<article class="patch-entry"><div class="patch-version">Ver. 3.0</div><h3>図鑑と探索機能を大幅更新</h3><ul>'+
  '<li>全収蔵品の個別ページと、解説の言語切り替えを追加しました。</li>'+
  '<li>世界マップ、画像の類似検索、音声ライブラリ、隠し展示を追加しました。</li>'+
  '<li>年間表彰、ブラウザー内の閲覧統計、絶滅危惧種の記録を追加しました。</li>'+
  '<li>訂正提案、新着通知、配色・文字サイズ・カード表示の設定を追加しました。</li>'+
  '<li>スマホのナビゲーションと図鑑の絞り込みを改善しました。</li></ul></article>\n'+
  '<article class="patch-entry"><div class="patch-version">Ver. 2.1');
if(!html.includes('gallery-ui.css'))html=html.replace('</head>','<link rel="stylesheet" href="gallery-ui.css?v=4"></head>');
if(!html.includes('gallery-photos.js'))html=html.replace('<script src="atlas.js?v=4">','<script src="gallery-photos.js?v=4"></script>\n<script src="atlas.js?v=4">');
if(!html.includes('gallery-ui.js'))html=html.replace('</body>','<script src="gallery-ui.js?v=4"></script>\n</body>');
if(!html.includes('Ver. 4.0'))html=html.replace('<article class="patch-entry"><div class="patch-version">Ver. 3.0',
  '<article class="patch-entry"><div class="patch-version">Ver. 4.0</div><h3>画像中心の図鑑にリニューアル</h3><ul>'+
  '<li>全309件に図鑑用イラストを用意し、利用条件を確認した関連資料画像を追加しました。</li>'+
  '<li>画像カード、サイドナビゲーション、スマホ用メニューを一新しました。</li>'+
  '<li>詳細ページに画像の出典とライセンスを表示し、画像検索の比較対象を拡充しました。</li></ul></article>\n'+
  '<article class="patch-entry"><div class="patch-version">Ver. 3.0');
fs.writeFileSync(path.join(root,'index.html'),html);
console.log('Built '+data.length+' detail pages, '+data.filter(e=>e.date).length+' timeline matches.');
