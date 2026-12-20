(() => {
  const clues=[
    ['HOF-001','柴犬の写真と、英語を崩した独特の言葉づかい。'],
    ['EX-03','火に囲まれた犬が平静を装っている漫画の一コマ。'],
    ['EX-86','不機嫌そうな表情で知られる猫の写真。'],
    ['EX-99','別のリンクを装い、80年代の男性歌手のMVへ誘導するいたずら。'],
    ['EX-08','ちょんまげ小僧のメンバーが自己紹介で使う言葉。'],
    ['EX-38','コンビニの店内放送で大学の魅力を勢いよく紹介するCM。'],
    ['EX-49','クイズ王の河野玄斗さんに結びつく、相手への一言。'],
    ['EX-65','Google Pixel の写真編集機能を紹介するCMのフレーズ。'],
    ['EX-67','ボールを相手のゴールへ飛ばす対戦玩具のCM。'],
    ['EX-73','ハンバーガー店のキャラクターが踊るCMで知られる掛け声。'],
    ['EX-158','「やられたらやり返す、〇〇だ！」。銀行員を主人公にしたドラマの台詞。'],
    ['EX-160','「いつやるの？」に続く、東進ハイスクールの林修さんの返答。'],
    ['EX-174','オリックス時代の糸井嘉男選手がキャプテンについて話す場面。'],
    ['EX-185','プロ野球の村上宗隆選手に結びつく短いツッコミ。'],
    ['EX-210','「お前はもう……」と続く、『北斗の拳』のケンシロウの台詞。'],
    ['EX-213','2007年に発売された歌声合成ソフトのバーチャル・シンガー。'],
    ['EX-260','掲示板で「ぬるぽ」と書かれた後に返す掛け合い。'],
    ['EX-12','カップルで歩く男性が、別の女性を振り返る写真。'],
    ['EX-28','兵庫県議だった人物が会見で大きく泣いた映像。'],
    ['EX-31','HIKAKINのゲーム実況で「何をしてんの」が別の言葉に聞こえた。'],
    ['EX-69','モデルのアン ミカさんが白いタオルの色合いを語った一言。'],
    ['EX-72','映画の宣伝で赤髪の海賊が朝のじゃんけんに登場。'],
    ['EX-74','小池都知事が記者に距離を取るよう呼びかけた言葉。'],
    ['EX-79','2018年のサッカーW杯で、大迫選手を称えた高校時代のインタビュー。'],
    ['EX-101','大きな笑みを浮かべた顔の落書き風イラスト。'],
    ['EX-105','電子キーボードを弾く猫の映像。'],
    ['EX-106','PSYの乗馬風ダンスが世界に広まった楽曲。'],
    ['EX-107','静かな場面から大勢が急に踊り出す短い動画。'],
    ['EX-108','氷水をかぶって寄付や次の挑戦者を呼びかける活動。'],
    ['EX-110','カエルのキャラクターがさまざまな表情で描かれるミーム。'],
    ['EX-112','バスケットボール選手の泣き顔を合成した画像。'],
    ['EX-119','赤ちゃんが砂浜で拳を握る写真。'],
    ['EX-169','『ONE PIECE』の赤髪の海賊にちなんだ定型表現。'],
    ['EX-171','泣きそうな顔や悲しい気持ちを表す短いネット語。'],
    ['EX-187','『ドラゴンボール』の台詞に由来する、左右を取り違えたと気づく一言。'],
    ['EX-198','『名探偵コナン』の関西弁のやり取りで知られる台詞。'],
    ['EX-199','仕事中の猫がヘルメット姿で指差し確認をするイラスト。'],
    ['EX-203','仮面ライダーに向けた怒りの台詞で知られる掛け声。'],
    ['EX-212','枝豆をモチーフにした東北発の音声キャラクター。'],
    ['EX-214','歌声合成の創作文化から広まった、赤いツインドリルのキャラクター。'],
    ['EX-225','ラブライブ！のキャラクターへの問いかけと、好きなものを答える掛け合い。'],
    ['EX-227','シカを題材にしたアニメの主題歌イントロとダンス。'],
    ['EX-229','サッカー日本代表の折り返しがゴールライン際で判定された場面。'],
    ['EX-255','『ドラえもん』ののび太の動きがカマキリに似ていると話題になった場面。']
  ];
  const genres=['画像・リアクション','セリフ・ネットスラング','キャラクター・動画','人物・ネット文化','スポーツ','ゲーム','アニメ','漫画','特撮','CM・広告','映画','ドラマ'];
  const shuffle=(a,random=Math.random)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
  function create(entries,mode,difficulty,count,seed){
    let state=seed>>>0;
    const random=seed===undefined?Math.random:()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
    const mix=a=>shuffle(a,random);
    const byId=new Map(entries.map(e=>[e.id,e]));
    const pool=clues.filter(([id])=>byId.has(id));
    const size=difficulty==='easy'?3:difficulty==='hard'?6:4;
    const available=mode==='picture'?pool.filter(([id])=>globalThis.MemeQuizArt?.ids.includes(id)):pool;
    const questions=[];let typeOrder=[];
    for(const [id,clue] of mix(available).slice(0,count)){
      const entry=byId.get(id);
      if(mode==='mixed'&&questions.length%3===0)typeOrder=mix(['origin','genre','boolean']);
      const type=mode==='mixed'?typeOrder[questions.length%3]:mode;
      let prompt,options,answer,explanation;
      if(type==='genre'){
        answer=mix(entry.genres)[0];
        const wrong=mix(genres.filter(g=>!entry.genres.includes(g))).slice(0,size-1);
        options=mix([answer,...wrong]);
        prompt='「'+entry.name+'」に付いているジャンルはどれ？';
        explanation=entry.name+' の登録ジャンルは '+entry.genres.join('・')+' です。';
      }else if(type==='boolean'){
        const same=random()<.5;
        const alternatives=pool.map(([other])=>byId.get(other)).filter(e=>e.id!==id);
        const similar=alternatives.filter(e=>e.genres.some(g=>entry.genres.includes(g)));
        const other=mix(difficulty==='hard'&&similar.length?similar:alternatives)[0];
        const candidate=same?entry:other;
        prompt='「'+clue+'」の元ネタは「'+candidate.name+'」である。';
        options=['○','×'];answer=same?'○':'×';
        explanation='正しい元ネタは '+entry.name+' です。';
      }else{
        const candidates=available.map(([other])=>byId.get(other)).filter(e=>e.id!==id);
        const similar=candidates.filter(e=>e.genres.some(g=>entry.genres.includes(g)));
        const ordered=difficulty==='hard'?[...mix(similar),...mix(candidates.filter(e=>!similar.includes(e)))]:mix(candidates);
        options=mix([entry.name,...ordered.slice(0,size-1).map(e=>e.name)]);
        answer=entry.name;prompt=type==='picture'?'このイラストが示すミームは？':clue;explanation='元ネタは '+entry.name+' です。';
      }
      questions.push({id,type,prompt,options,answer,explanation,art:type==='picture'?globalThis.MemeQuizArt.svg(id):''});
    }
    return questions;
  }
  globalThis.MemeQuiz={create,clueCount:clues.length};
})();
