const fs=require('node:fs'),path=require('node:path'),file=path.join(__dirname,'gallery-photos.js');
const photos=JSON.parse(fs.readFileSync(file,'utf8').replace(/^globalThis.MemeGalleryPhotos = /,'').replace(/;\s*$/,''));
for(const [id,p] of Object.entries(photos)){
  let filename='';try{filename=decodeURIComponent(p.url);}catch{}
  if(/logo|ロゴ|emblem|insignia|flag_of_|replace_this|replace%20this|placeholder/i.test(filename)||['EX-25','EX-95','EX-153'].includes(id))delete photos[id];
  else p.kind='related';
}
photos['HOF-001']={
  url:'https://upload.wikimedia.org/wikipedia/commons/7/70/Doge_meme.png',
  page:'https://commons.wikimedia.org/wiki/File:Doge_meme.png',author:'Roberto Vasarri',
  license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',subject:'Doge',kind:'example'
};
photos['EX-100']={
  url:'https://upload.wikimedia.org/wikipedia/commons/4/44/CatLolCatExample.jpg',
  page:'https://commons.wikimedia.org/wiki/File:CatLolCatExample.jpg',author:'Paulo Ordoveza',
  license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',subject:'LOLcat',kind:'example'
};
for(const id of ['EX-86','EX-105','EX-108','EX-115','EX-262','EX-267'])if(photos[id])photos[id].kind='example';
fs.writeFileSync(file,'globalThis.MemeGalleryPhotos = '+JSON.stringify(photos)+';\n');
console.log('Retained '+Object.keys(photos).length+' licensed images.');
