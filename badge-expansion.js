/* Additional achievements. Existing badge IDs remain unchanged. */
globalThis.MemeBadgeExpansion=(()=>{
  function definitions(p,entries){
    const byId=new Map(entries.map(e=>[e.id,e]));
    const favorites=p.favorites.map(id=>byId.get(id)).filter(Boolean),rounds=p.rounds;
    const genres=new Set(favorites.flatMap(e=>e.genres||[]));
    const activities=Array.isArray(p.activities)?p.activities:[];
    const result=[];
    const add=(id,name,icon,condition,current,target,category)=>result.push({id:'extra-'+id,name,icon,condition,current,target,category});
    const count=(items,fn)=>items.filter(fn).length;
    const uniqueDays=items=>new Set(items.map(r=>r.date).filter(Boolean)).size;
    const genreList=[['画像・リアクション','リアクション'],['セリフ・ネットスラング','ネット語録'],['キャラクター・動画','動画キャラクター'],['人物・ネット文化','ネット人物史'],['スポーツ','スポーツ'],['ゲーム','ゲーム'],['アニメ','アニメ'],['漫画','漫画'],['特撮','特撮'],['CM・広告','広告'],['映画','映画'],['ドラマ','ドラマ']];
    for(const [i,[genre,label]] of genreList.entries()){
      const n=count(favorites,e=>(e.genres||[]).includes(genre));
      add('genre-'+i,label+'の入口','◈',genre+'のミームをお気に入りに1件登録する',n,1,'ジャンル収集');
      const goal=Math.min(5,entries.filter(e=>(e.genres||[]).includes(genre)).length);
      if(goal>1)add('genre-deep-'+i,label+'の収集帳','◆',genre+'のミームを'+goal+'件登録する',n,goal,'ジャンル収集');
    }
    for(const [n,name] of [[3,'小さな収蔵庫'],[15,'収蔵棚'],[30,'収蔵室'],[75,'大収蔵庫'],[100,'百選の館'],[150,'収蔵アーカイブ'],[200,'収蔵博物館']])
      add('favorites-'+n,name,'◇','お気に入りを'+n+'件登録する',favorites.length,n,'お気に入り');
    for(const [n,name] of [[2,'二分野探訪'],[4,'四分野探訪'],[8,'八分野探訪'],[10,'十分類の旅'],[12,'全ジャンル探訪']])
      add('breadth-'+n,name,'⬡','お気に入りに'+n+'ジャンルを含める',genres.size,n,'お気に入り');
    for(const [origin,label] of [['jp','日本発'],['world','海外発']]){
      const n=count(favorites,e=>e.origin===origin);
      for(const t of [1,5,15])add('origin-'+origin+'-'+t,label+'コレクション '+t,'◎',label+'のミームを'+t+'件お気に入りに登録する',n,t,'ジャンル収集');
    }
    for(const [n,name] of [[2,'二回目の挑戦'],[10,'十回の挑戦'],[50,'五十回の挑戦'],[100,'百回の挑戦'],[200,'二百回の挑戦']])
      add('rounds-'+n,name,'⚑','クイズを'+n+'回完走する',rounds.length,n,'クイズ');
    const total=rounds.reduce((s,r)=>s+r.score,0);
    for(const [n,name] of [[10,'十問の記録'],[50,'五十問の記録'],[200,'二百問の記録'],[500,'五百問の記録'],[1000,'千問の記録']])
      add('correct-'+n,name,'✎','累計'+n+'問正解する',total,n,'クイズ');
    const best=Math.max(0,...rounds.map(r=>r.score)),streak=Math.max(0,...rounds.map(r=>r.streak||0));
    for(const n of [1,3,7,10,15,20])add('best-'+n,'一回で'+n+'問正解','★','1回のクイズで'+n+'問以上正解する',best,n,'クイズ');
    for(const n of [2,4,7,12,15,20])add('streak-'+n,n+'連続正解','✦',n+'問連続で正解する',streak,n,'クイズ');
    for(const [mode,label] of [['mixed','ミックス'],['origin','元ネタ当て'],['genre','ジャンル当て'],['boolean','○×'],['picture','イラスト']]){
      const subset=rounds.filter(r=>r.mode===mode);
      for(const n of [1,3,10])add('mode-'+mode+'-'+n,label+'名鑑 '+n,'▧',label+'クイズを'+n+'回完走する',subset.length,n,'クイズ');
    }
    for(const [difficulty,label] of [['easy','やさしい'],['normal','普通'],['hard','難しい']]){
      const subset=rounds.filter(r=>r.difficulty===difficulty);
      for(const n of [1,5,15])add('difficulty-'+difficulty+'-'+n,label+'への挑戦 '+n,'⚑',label+'のクイズを'+n+'回完走する',subset.length,n,'クイズ');
    }
    for(const n of [2,5,10,14,30,60])add('days-'+n,n+'日分の学習記録','☀','異なる'+n+'日分のクイズを完走する',uniqueDays(rounds),n,'クイズ');
    const daily=rounds.filter(r=>r.challenge);
    for(const n of [2,5,10,14,30])add('daily-'+n,'日替わり記録 '+n,'☼','今日のクイズを異なる'+n+'日分完走する',uniqueDays(daily),n,'クイズ');
    const perfect=rounds.filter(r=>r.score===r.total);
    for(const n of [3,5,10])add('perfect-'+n,'満点記録 '+n,'♕','全問正解を'+n+'回達成する',perfect.length,n,'クイズ');
    for(const n of [2,3,4,5])add('modes-'+n,'モード巡り '+n,'△',n+'種類のクイズモードで完走する',new Set(rounds.map(r=>r.mode).filter(m=>m&&m!=='legacy')).size,n,'クイズ');
    for(const n of [3,7,10,30,50,100])add('votes-'+n,'投票記録 '+n,'✓','人気投票を'+n+'件記録する',p.votes.length,n,'投票・申請');
    for(const n of [2,5,10])add('requests-'+n,'申請記録 '+n,'✉','申請送信を自己申告で'+n+'件記録する',count(p.requests,r=>r.kind==='submitted'),n,'投票・申請');
    const events=[['appraisal','鑑定','鑑定団で回答する'],['fusion','錬金','錬金術の作品を保存する'],['map','世界地図','世界ミームマップで国を選ぶ'],['image','画像探索','画像検索を実行する'],['observation','文化観察','外部使用例を保存する']];
    for(const [key,label,action] of events){
      const n=count(activities,a=>a.type===key);
      for(const t of [1,3,10])add('activity-'+key+'-'+t,label+'の記録 '+t,'✦',action+'ことを'+t+'回記録する',n,t,'探索');
    }
    return result;
  }
  function mark(type,key){document.dispatchEvent(new CustomEvent('meme-achievement-action',{detail:{type,key:String(key)}}));}
  return {definitions,mark};
})();
