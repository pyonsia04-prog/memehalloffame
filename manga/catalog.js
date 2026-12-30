(()=>{
  const works=[
    {title:'ドラえもん',author:'藤子・F・不二雄',years:'1969–1996',genres:['SF・ファンタジー','ギャグ'],blurb:'未来から来た猫型ロボットと、のび太たちの日常を描く国民的児童漫画。'},
    {title:'ONE PIECE',author:'尾田栄一郎',years:'1997–',genres:['冒険','バトル'],blurb:'海賊王を目指すルフィと仲間たちが、広大な海を冒険する物語。'},
    {title:'名探偵コナン',author:'青山剛昌',years:'1994–',genres:['ミステリー','少年'],blurb:'高校生探偵・工藤新一が子どもの姿になり、難事件に挑む推理漫画。'},
    {title:'クレヨンしんちゃん',author:'臼井儀人',years:'1990–2010',genres:['コメディ','日常'],blurb:'自由奔放な幼稚園児しんのすけと野原一家の日々を描くファミリーコメディ。'},
    {title:'SLAM DUNK',author:'井上雄彦',years:'1990–1996',genres:['スポーツ','青春'],blurb:'湘北高校バスケ部の成長と試合を描く、青春バスケットボール漫画。'},
    {title:'ドラゴンボール',author:'鳥山明',years:'1984–1995',genres:['バトル','SF・ファンタジー'],blurb:'孫悟空の冒険から宇宙規模の戦いまでを描くアクション作品。'},
    {title:'NARUTO -ナルト-',author:'岸本斉史',years:'1999–2014',genres:['バトル','冒険'],blurb:'火影を目指す忍者うずまきナルトの成長と仲間との絆を描く。'},
    {title:'HUNTER×HUNTER',author:'冨樫義博',years:'1998–',genres:['冒険','バトル'],blurb:'父を探す少年ゴンが、仲間とともにハンターの世界を旅する物語。'},
    {title:'呪術廻戦',author:'芥見下々',years:'2018–2024',genres:['バトル','ダークファンタジー'],blurb:'呪いをめぐる戦いに身を投じた虎杖悠仁たちを描く現代呪術譚。'},
    {title:'鬼滅の刃',author:'吾峠呼世晴',years:'2016–2020',genres:['バトル','歴史'],blurb:'鬼に家族を奪われた炭治郎が、妹を人間に戻すため戦う物語。'},
    {title:'ジョジョの奇妙な冒険',author:'荒木飛呂彦',years:'1987–',genres:['バトル','冒険'],blurb:'ジョースター家の世代を越えた因縁と冒険を描くシリーズ作品。'},
    {title:'BLEACH',author:'久保帯人',years:'2001–2016',genres:['バトル','ダークファンタジー'],blurb:'死神の力を得た高校生・黒崎一護が、仲間とともに戦う物語。'},
    {title:'鋼の錬金術師',author:'荒川弘',years:'2001–2010',genres:['冒険','ダークファンタジー'],blurb:'失った身体を取り戻すため、エルリック兄弟が賢者の石を追う。'},
    {title:'銀魂',author:'空知英秋',years:'2004–2019',genres:['コメディ','SF・ファンタジー'],blurb:'異星人が暮らす江戸を舞台に、万事屋の仲間たちが騒動を巻き起こす。'},
    {title:'進撃の巨人',author:'諫山創',years:'2009–2021',genres:['ダークファンタジー','アクション'],blurb:'巨人に脅かされる世界で、人類の自由と壁の外の真実を追う。'},
    {title:'ちびまる子ちゃん',author:'さくらももこ',years:'1986–',genres:['日常','コメディ'],blurb:'昭和の町を舞台に、小学生まる子と家族や友人たちの日常を描く。'},
    {title:'ちいかわ',author:'ナガノ',years:'2020–',genres:['日常','ファンタジー'],blurb:'小さくてかわいいキャラクターたちの、楽しくも少し不思議な暮らし。'},
    {title:'SPY×FAMILY',author:'遠藤達哉',years:'2019–',genres:['コメディ','アクション'],blurb:'スパイ、殺し屋、超能力者が秘密を抱えた仮初めの家族になる。'},
    {title:'チェンソーマン',author:'藤本タツキ',years:'2018–',genres:['アクション','ダークファンタジー'],blurb:'悪魔が存在する世界で、デンジがチェンソーの悪魔とともに戦う。'},
    {title:'ハイキュー!!',author:'古舘春一',years:'2012–2020',genres:['スポーツ','青春'],blurb:'小柄な日向翔陽が仲間とともに高校バレーの頂点を目指す。'},
    {title:'ちはやふる',author:'末次由紀',years:'2007–2022',genres:['スポーツ','青春'],blurb:'競技かるたに情熱を注ぐ千早たちの青春と挑戦を描く。'},
    {title:'火の鳥',author:'手塚治虫',years:'1954–1988',genres:['SF・ファンタジー','歴史'],blurb:'火の鳥を軸に、生と死、人間の営みを時代を越えて描く大河作品。'},
    {title:'ブラック・ジャック',author:'手塚治虫',years:'1973–1983',genres:['医療','ドラマ'],blurb:'無免許の天才外科医ブラック・ジャックが、患者と向き合う医療漫画。'},
    {title:'北斗の拳',author:'原作：武論尊／作画：原哲夫',years:'1983–1988',genres:['バトル','アクション'],blurb:'核戦争後の荒廃した世界で、北斗神拳伝承者ケンシロウが旅をする。'},
    {title:'遊☆戯☆王',author:'高橋和希',years:'1996–2004',genres:['冒険','ゲーム'],blurb:'闇のゲームをめぐる物語から、カードバトルの世界へ広がった作品。'},
    {title:'トリコ',author:'島袋光年',years:'2008–2016',genres:['冒険','グルメ'],blurb:'未知の食材を求める美食屋トリコが、世界中を冒険する。'},
    {title:'タッチ',author:'あだち充',years:'1981–1986',genres:['スポーツ','青春'],blurb:'双子の兄弟と幼なじみを中心に、野球と青春の日々を描く。'},
    {title:'こちら葛飾区亀有公園前派出所',author:'秋本治',years:'1976–2016',genres:['コメディ','日常'],blurb:'派出所勤務の両津勘吉が、下町で次々と騒動を起こす長編コメディ。'},
    {title:'美味しんぼ',author:'作：雁屋哲／画：花咲アキラ',years:'1983–',genres:['グルメ','ドラマ'],blurb:'新聞社の記者たちが食と文化をめぐる課題に向き合うグルメ漫画。'},
    {title:'ゴルゴ13',author:'さいとう・たかを',years:'1968–',genres:['アクション','劇画'],blurb:'超一流の狙撃手デューク東郷の任務を描くハードボイルド劇画。'},
    {title:'ベルサイユのばら',author:'池田理代子',years:'1972–1973',genres:['歴史','ドラマ'],blurb:'フランス革命期を舞台に、宮廷と革命に生きる人々を描く。'},
    {title:'デスノート',author:'原作：大場つぐみ／作画：小畑健',years:'2003–2006',genres:['ミステリー','サスペンス'],blurb:'名前を書かれた人が死ぬノートをめぐり、二人の頭脳戦が始まる。'},
    {title:'寄生獣',author:'岩明均',years:'1988–1995',genres:['SF・ファンタジー','ホラー'],blurb:'人間に寄生する生物と共生することになった新一の変化を描く。'},
    {title:'モブサイコ100',author:'ONE',years:'2012–2017',genres:['アクション','コメディ'],blurb:'強力な超能力を持つ中学生モブが、自分らしさを探す成長譚。'},
    {title:'葬送のフリーレン',author:'原作：山田鐘人／作画：アベツカサ',years:'2020–',genres:['冒険','ファンタジー'],blurb:'魔王討伐後の世界で、長命の魔法使いフリーレンが人を知る旅に出る。'},
    {title:'ぼっち・ざ・ろっく！',author:'はまじあき',years:'2018–',genres:['音楽','コメディ'],blurb:'人見知りのギタリスト・後藤ひとりがバンド活動を通じて一歩ずつ進む。'},
    {title:'よつばと！',author:'あずまきよひこ',years:'2003–',genres:['日常','コメディ'],blurb:'よつばと周囲の人々が過ごす、何気ない毎日の発見を描く。'},
    {title:'犬夜叉',author:'高橋留美子',years:'1996–2008',genres:['冒険','ファンタジー'],blurb:'現代の少女かごめが戦国時代へ渡り、犬夜叉たちと旅をする。'},
    {title:'らんま1/2',author:'高橋留美子',years:'1987–1996',genres:['コメディ','バトル'],blurb:'水をかぶると姿が変わる格闘家・早乙女乱馬をめぐるラブコメディ。'},
    {title:'キャプテン翼',author:'高橋陽一',years:'1981–',genres:['スポーツ','青春'],blurb:'大空翼たちがサッカーを通して成長し、世界へ挑むシリーズ。'},
    {title:'宇宙兄弟',author:'小山宙哉',years:'2008–',genres:['SF・ファンタジー','ドラマ'],blurb:'宇宙飛行士を目指す兄弟の挑戦と、宇宙開発の現場を描く。'},
    {title:'ベルセルク',author:'三浦建太郎',years:'1989–',genres:['ダークファンタジー','アクション'],blurb:'剣士ガッツの旅と宿命を重厚な筆致で描くダークファンタジー。'},
    {title:'ヴィンランド・サガ',author:'幸村誠',years:'2005–2024',genres:['歴史','アクション'],blurb:'北欧のヴァイキング時代を舞台に、戦士トルフィンの生き方を描く。'},
    {title:'キングダム',author:'原泰久',years:'2006–',genres:['歴史','アクション'],blurb:'春秋戦国時代の中国を舞台に、天下の大将軍を目指す信の歩みを描く。'},
    {title:'MAJOR',author:'満田拓也',years:'1994–2010',genres:['スポーツ','青春'],blurb:'主人公・茂野吾郎が野球選手として成長していく長編スポーツ漫画。'},
    {title:'あしたのジョー',author:'高森朝雄（原作）／ちばてつや（作画）',years:'1968–1973',genres:['スポーツ','ドラマ'],blurb:'ボクシングに打ち込む矢吹丈の生き方と、ライバルとの闘いを描く。'},
    {title:'アオアシ',author:'小林有吾',years:'2015–2025',genres:['スポーツ','青春'],blurb:'Jリーグのユースチームに入った青井葦人が、サッカー選手として成長する。'},
    {title:'ワールドトリガー',author:'葦原大介',years:'2013–',genres:['SF・ファンタジー','バトル'],blurb:'異世界からの侵略者に備える組織と、隊員たちの戦術戦を描く。'},
    {title:'メイドインアビス',author:'つくしあきひと',years:'2012–',genres:['冒険','ダークファンタジー'],blurb:'巨大な縦穴アビスへ降りていくリコとレグの冒険を描く。'},
    {title:'その他の漫画',author:'作品を順次追加中',years:'—',genres:['その他'],blurb:'この図鑑にまだ載っていない作品のための分類です。作品情報を確認して追加していきます。'}
  ];
  const genres=['すべて',...new Set(works.flatMap(w=>w.genres))];
  const cards=document.querySelector('#cards'),search=document.querySelector('#search'),count=document.querySelector('#count'),filters=document.querySelector('#genres');
  let selected='すべて';
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  genres.forEach(g=>{const b=document.createElement('button');b.type='button';b.className='filter';b.textContent=g;b.setAttribute('aria-pressed',String(g===selected));b.addEventListener('click',()=>{selected=g;filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});filters.append(b)});
  function render(){const q=search.value.trim().toLocaleLowerCase();const visible=works.filter(w=>(selected==='すべて'||w.genres.includes(selected))&&(!q||[w.title,w.author,w.years,w.blurb,...w.genres].join(' ').toLocaleLowerCase().includes(q)));count.textContent=`${visible.length}作品を表示中`;cards.innerHTML=visible.length?visible.map((w,i)=>`<article class="card"><div class="cover"><b>WORKS / ${String(i+1).padStart(3,'0')}</b><span>漫</span></div><div class="card-content"><h2>${escape(w.title)}</h2><div class="meta">${escape(w.author)} · ${escape(w.years)}</div><p>${escape(w.blurb)}</p><div class="tags">${w.genres.map(g=>`<span class="tag">${escape(g)}</span>`).join('')}</div></div></article>`).join(''):'<div class="empty">条件に合う作品がありません。検索語を変えてください。</div>'}
  search.addEventListener('input',render);render();
})();
