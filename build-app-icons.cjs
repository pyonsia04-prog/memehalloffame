const fs=require('fs'),zlib=require('zlib');
const crc=b=>{let n=0xffffffff;for(const v of b){n^=v;for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0);}return (n^0xffffffff)>>>0;};
function chunk(type,data){const t=Buffer.from(type),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(data.length);c.writeUInt32BE(crc(Buffer.concat([t,data])));return Buffer.concat([l,t,data,c]);}
function icon(size){
  const raw=Buffer.alloc(size*(size*4+1));
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=x/size*40,v=y/size*40;
    const glyphs=['10001 11011 10101 10101 10001 10001 10001','10001 10001 10001 11111 10001 10001 10001','11111 10000 10000 11110 10000 10000 10000'];
    const gx=Math.floor((u-9)/1.45),gy=Math.floor((v-15)/1.45),letter=Math.floor(gx/6),col=gx%6;
    const mark=letter>=0&&letter<3&&col>=0&&col<5&&gy>=0&&gy<7&&glyphs[letter].split(' ')[gy][col]==='1';
    const border=(u>5&&u<35&&v>5&&v<35)&&(u<6||u>34||v<6||v>34);
    const i=y*(size*4+1)+1+x*4;
    raw.set(mark||border?[32,33,31,255]:[247,246,242,255],i);
  }
  const ih=Buffer.alloc(13);ih.writeUInt32BE(size,0);ih.writeUInt32BE(size,4);ih[8]=8;ih[9]=6;
  fs.writeFileSync('app-icon-'+size+'.png',Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));
}
[192,512].forEach(icon);
