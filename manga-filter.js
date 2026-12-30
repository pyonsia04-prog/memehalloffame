(() => {
  if(document.body.dataset.mangaHall!=='true')return;
  const all=globalThis.MemeAtlasData||[];
  const series=[
    ['ONE PIECE',['ONE PIECE','ワンピース','シャンクス','ルフィ','ウソップ','白ひげ','エース']],
    ['ドラえもん',['ドラえもん','のび太','ジャイアン','スネ夫','しずか']],
    ['クレヨンしんちゃん',['クレヨンしんちゃん','しんのすけ','ぶりぶりざえもん','オトナ帝国','マカオ','ジョマ']],
    ['呪術廻戦',['呪術廻戦','五条悟','夏油傑','羂索','宿儺','漏瑚','禪院直哉']],
    ['鬼滅の刃',['鬼滅の刃','炭治郎','冨岡義勇','鱗滝','那田蜘蛛山','サイコロステーキ']],
    ['名探偵コナン',['名探偵コナン','コナン','工藤','服部平次']],
    ['ジョジョの奇妙な冒険',['ジョジョ','ポルナレフ','岸辺露伴','ディオ','承太郎','DIO']],
    ['ドラゴンボール',['ドラゴンボール','ベジータ','フリーザ','悟空']],
    ['SLAM DUNK',['SLAM DUNK','スラムダンク','安西先生','三井寿']],
    ['NARUTO',['NARUTO','ナルト','サスケ']],
    ['HUNTER×HUNTER',['HUNTER×HUNTER','HUNTER×HUNTER','ハンターハンター','ヨークシン']],
    ['BLEACH',['BLEACH','ブリーチ','チャド','霊圧']],
    ['鋼の錬金術師',['鋼の錬金術師','ショウ・タッカー','エド']],
    ['銀魂',['銀魂']],
    ['トリコ',['トリコ']],
    ['遊☆戯☆王',['遊☆戯☆王','遊戯王','城之内','ワイト']],
    ['北斗の拳',['北斗の拳','ケンシロウ']],
    ['ちいかわ',['ちいかわ']],
    ['その他・作品未分類',[]]
  ];
  const manga=all.filter(e=>Array.isArray(e.genres)&&e.genres.includes('漫画')).map(e=>{
    const text=[e.name,e.keywords,e.description].join(' ').toLowerCase();
    const found=series.find(([title,terms])=>terms.some(term=>text.includes(term.toLowerCase())));
    return {...e,details:{...(e.details||{}),manga:found?.[0]||'その他・作品未分類'}};
  });
  globalThis.MemeAtlasData=manga;
  if(Array.isArray(window.memeEntries))window.memeEntries=window.memeEntries.filter(e=>Array.isArray(e.genres)&&e.genres.includes('漫画')).map(e=>({...e,details:manga.find(row=>row.id===e.id)?.details}));
})();
