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
for (const m of html.matchAll(/<article class="era"[\s\S]*?<\/article>/g)) {
  const year = /class="era-year">([^<]+)/.exec(m[0])?.[1];
  const name = /<h3>([\s\S]*?)<\/h3>/.exec(m[0])?.[1];
  const kind = /class="era-kind">([^<]+)/.exec(m[0])?.[1];
  if (year && name) timeline.set(decode(name).trim(), {year:decode(year),kind:decode(kind || '')});
}
const data = entries.map(e=>({...e, date:timeline.get(e.name)?.year || '', dateKind:timeline.get(e.name)?.kind || ''}));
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
  const page='<!doctype html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<title>'+esc(e.name)+' | ミーム殿堂図鑑</title><meta name="description" content="'+esc(e.description)+'">'+
    '<link rel="stylesheet" href="../../atlas.css?v=3"><script defer src="../../atlas-data.js?v=3"></script><script defer src="../../atlas-en.js?v=3"></script><script defer src="../../quiz-art.js?v=2"></script><script defer src="../../atlas.js?v=3"></script></head>'+
    '<body class="atlas-detail" data-meme-id="'+esc(e.id)+'"><main class="atlas-shell">'+
    '<a class="atlas-back" href="../../#collection">← ミーム図鑑に戻る</a>'+
    '<div id="atlas-detail-content"><div class="atlas-kicker">MEME ENCYCLOPEDIA / '+esc(e.id)+'</div><h1>'+esc(e.name)+'</h1>'+
    '<p>'+esc(e.label)+' ・ '+esc(e.genres.join(' / '))+'</p><p>'+esc(e.description)+'</p>'+
    '<p>年表の記録　'+esc(e.date || '未確認')+'</p>'+
    (e.source?'<p><a href="'+esc(e.source)+'">元ネタの参考資料 ↗</a></p>':'')+'</div>'+
    '<nav class="atlas-adjacent"><a href="../'+esc(previous.id)+'/">← '+esc(previous.name)+'</a><a href="../'+esc(next.id)+'/">'+esc(next.name)+' →</a></nav>'+
    '</main></body></html>';
  fs.writeFileSync(path.join(dir,'index.html'),page);
}
if (!html.includes('src="atlas.js?v=3"')) {
  html=html.replace('</head>','<link rel="stylesheet" href="atlas.css?v=3"></head>')
    .replace('</body>','<script src="atlas-data.js?v=3"></script>\n<script src="atlas.js?v=3"></script>\n</body>');
}
if (!html.includes('src="atlas-en.js?v=3"')) html=html.replace('<script src="atlas.js?v=3">','<script src="atlas-en.js?v=3"></script>\n<script src="atlas.js?v=3">');
if (!html.includes('Ver. 3.0')) html=html.replace('<article class="patch-entry"><div class="patch-version">Ver. 2.1',
  '<article class="patch-entry"><div class="patch-version">Ver. 3.0</div><h3>図鑑と探索機能を大幅更新</h3><ul>'+
  '<li>全収蔵品の個別ページと、解説の言語切り替えを追加しました。</li>'+
  '<li>世界マップ、画像の類似検索、音声ライブラリ、隠し展示を追加しました。</li>'+
  '<li>年間表彰、ブラウザー内の閲覧統計、絶滅危惧種の記録を追加しました。</li>'+
  '<li>訂正提案、新着通知、配色・文字サイズ・カード表示の設定を追加しました。</li>'+
  '<li>スマホのナビゲーションと図鑑の絞り込みを改善しました。</li></ul></article>\n'+
  '<article class="patch-entry"><div class="patch-version">Ver. 2.1');
fs.writeFileSync(path.join(root,'index.html'),html);
console.log('Built '+data.length+' detail pages, '+data.filter(e=>e.date).length+' timeline matches.');
