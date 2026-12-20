const fs=require('fs'),zlib=require('zlib');
const crc=b=>{let n=0xffffffff;for(const v of b){n^=v;for(let i=0;i<8;i++)n=(n>>>1)^((n&1)?0xedb88320:0);}return (n^0xffffffff)>>>0;};
function chunk(type,data){const t=Buffer.from(type),l=Buffer.alloc(4),c=Buffer.alloc(4);l.writeUInt32BE(data.length);c.writeUInt32BE(crc(Buffer.concat([t,data])));return Buffer.concat([l,t,data,c]);}
function icon(size){
  const raw=Buffer.alloc(size*(size*4+1));
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=x/size*40,v=y/size*40;
    const diamond=Math.abs(u-20)/12+Math.abs(v-16)/7;
    const lower=Math.abs(v-(23+Math.max(0,1-Math.abs(u-20)/12)*7))<1.3&&Math.abs(u-20)<13;
    const bottom=Math.abs(v-(28+Math.max(0,1-Math.abs(u-20)/12)*7))<1.3&&Math.abs(u-20)<13;
    const white=Math.abs(diamond-1)<.17||lower||bottom;
    const i=y*(size*4+1)+1+x*4;
    raw.set(white?[255,255,255,255]:[83,84,216,255],i);
  }
  const ih=Buffer.alloc(13);ih.writeUInt32BE(size,0);ih.writeUInt32BE(size,4);ih[8]=8;ih[9]=6;
  fs.writeFileSync('app-icon-'+size+'.png',Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));
}
[192,512].forEach(icon);
