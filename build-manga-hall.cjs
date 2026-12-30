const fs=require('node:fs');
let source=fs.readFileSync('index.html','utf8');
source=source.replaceAll('gallery-ui.css?v=4','gallery-ui.css?v=10')
  .replaceAll('atlas.js?v=7','atlas.js?v=10').replaceAll('gallery-ui.js?v=7','gallery-ui.js?v=10');
const marker='window.memeEntries = entries;';
if(!source.includes(marker))throw Error('Could not find the collection data initializer');
let html=source.replace(marker,"window.memeEntries = entries.filter(entry=>entry.genres?.includes('漫画'));");
html=html.replace('<html lang="ja">','<html lang="ja">')
  .replace('<meta name="description" content="日本と世界のインターネット文化を記録する、ミーム殿堂図鑑。">','<meta name="description" content="漫画作品の名台詞や名場面から広がったミームを、作品ごとに探せるマンガ殿堂図鑑。">')
  .replace('<title>ミーム殿堂図鑑 — MEME HALL OF FAME</title>','<title>マンガ殿堂図鑑 — MANGA HALL OF FAME</title>')
  .replace('<body>','<body data-manga-hall="true">');
html=html.replace(/(href|src)="(?!https?:\/\/|\/\/|#|\.\.?\/)([^"]+)"/g,(_,attr,url)=>attr+'="../'+url+'"');
html=html.replace('<script src="../atlas-data.js?v=3.1"></script>','<script src="../atlas-data.js?v=3.1"></script>\n<script src="../manga-filter.js?v=1"></script>');
fs.mkdirSync('manga',{recursive:true});
fs.writeFileSync('manga/index.html',html,'utf8');
console.log('Built manga/index.html with manga-tagged entries');
