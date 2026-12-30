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
    {title:'その他の漫画',author:'作品を順次追加中',years:'—',genres:['その他'],blurb:'この図鑑にまだ載っていない作品のための分類です。作品情報を確認して追加していきます。'},
    {title:'鉄腕アトム',author:'手塚治虫',years:'1952–1968',genres:['SF・ファンタジー','アクション'],blurb:'科学省長官・天馬博士によって生み出された少年型ロボット、アトムの活躍を描く。人間とロボットの違いや、科学技術の使い方を物語に織り込みながら、アトムがさまざまな事件に向き合うSF漫画。'},
    {title:'パーマン',author:'藤子・F・不二雄',years:'1966–1968',genres:['SF・ファンタジー','コメディ'],blurb:'マスクとマントを授かった少年・須羽ミツ夫が、パーマンとして町の平和を守る。仲間のパーマンたちや相棒のコピーロボットとの日常を通じて、ヒーローの責任と子どもらしい暮らしをユーモラスに描く。'},
    {title:'オバケのQ太郎',author:'藤子不二雄（藤子・F・不二雄／藤子不二雄Ⓐ）',years:'1964–1974',genres:['コメディ','日常'],blurb:'大原家に居候するオバケのQ太郎と、正ちゃんたちのにぎやかな毎日を描く。空を飛べても人を驚かせるのは苦手で、食いしん坊なQ太郎が巻き起こす騒動を中心に、家族や友だちとの温かな交流が続く。'},
    {title:'怪物くん',author:'藤子不二雄Ⓐ',years:'1965–1969',genres:['コメディ','SF・ファンタジー'],blurb:'怪物ランドの王子・怪物くんが、お供のドラキュラ、オオカミ男、フランケンと人間界で暮らす。さまざまな怪物や人間との出会いを、怪物くんの多彩な能力と仲間たちの掛け合いで描くコメディ。'},
    {title:'忍者ハットリくん',author:'藤子不二雄Ⓐ',years:'1964–1988',genres:['コメディ','アクション'],blurb:'伊賀の忍者・ハットリくんが、三葉家に居候してケンイチの友だちになる。忍術を使った事件解決や、ライバルのケムマキとの対決を通じて、現代の町にやって来た忍者の日常を楽しく描く。'},
    {title:'サザエさん',author:'長谷川町子',years:'1946–1974',genres:['日常','コメディ'],blurb:'サザエ、マスオ、カツオ、ワカメ、タラオたち磯野家・フグ田家の暮らしを描く新聞連載漫画。戦後から高度成長期にかけての社会や家庭の変化を、身近な出来事と軽やかな笑いを通して映し出す。'},
    {title:'AKIRA',author:'大友克洋',years:'1982–1990',genres:['SF・ファンタジー','アクション'],blurb:'第三次世界大戦後に再建されたネオ東京で、暴走族の少年・金田と仲間の鉄雄が巨大な力をめぐる事件に巻き込まれる。都市の混乱、軍の計画、超能力の謎が交差する、緻密な描写で知られるSF漫画。'},
    {title:'バガボンド',author:'井上雄彦（原作：吉川英治）',years:'1998–',genres:['歴史','アクション'],blurb:'吉川英治の小説『宮本武蔵』を原作に、若き武蔵が剣の道を求めて各地を歩く姿を描く。強さとは何かを問いながら、武蔵や佐々木小次郎らの生き方と心の変化を、迫力ある筆致で追う歴史漫画。'},
    {title:'うる星やつら',author:'高橋留美子',years:'1978–1987',genres:['コメディ','SF・ファンタジー'],blurb:'地球を賭けた鬼ごっこをきっかけに、諸星あたると宇宙人の少女ラムを中心とした騒動が始まる。宇宙人や個性的な友人たちが次々登場し、恋愛のすれ違いとSF設定を組み合わせたドタバタコメディ。'},
    {title:'20世紀少年',author:'浦沢直樹',years:'1999–2006',genres:['ミステリー','サスペンス'],blurb:'子どものころ仲間たちと考えた「よげんの書」に似た事件が、大人になったケンヂの周囲で起こり始める。謎の教団「ともだち」の正体を追う現在と、少年時代の記憶が交互に描かれ、仲間たちの過去が巨大な陰謀へつながっていく長編サスペンス。'},
    {title:'はじめの一歩',author:'森川ジョージ',years:'1989–',genres:['スポーツ','ドラマ'],blurb:'いじめられっ子だった幕之内一歩が、ボクシングと出会い、プロのリングを目指す。鴨川ジムの仲間やライバルとの練習・試合を重ねながら、技術だけでなく自信や目標を見つけていく長期連載のボクシング漫画。'},
    {title:'ダンジョン飯',author:'九井諒子',years:'2014–2023',genres:['冒険','ファンタジー'],blurb:'迷宮で仲間を救うため、冒険者ライオスたちは魔物を食材として調理しながら探索を続ける。料理の工夫と迷宮の生態を丁寧に組み合わせ、食事の楽しさ、仲間との関係、迷宮に隠された仕組みを描くファンタジー作品。'},
    {title:'Dr.STONE',author:'原作：稲垣理一郎／作画：Boichi',years:'2017–2022',genres:['SF・ファンタジー','冒険'],blurb:'全人類が石化した世界で目覚めた科学好きの千空が、科学の力で文明を一から作り直そうとする。仲間を増やし、道具や技術を積み上げていく過程と、科学王国と対立勢力の駆け引きを描くサバイバル冒険漫画。'},
    {title:'弱虫ペダル',author:'渡辺航',years:'2008–',genres:['スポーツ','青春'],blurb:'アニメ好きの高校生・小野田坂道が、自転車競技部に入りロードレースの面白さを知る。仲間との練習やインターハイでの激しい勝負を通じ、坂道が持ち前の粘り強さを武器に成長していく自転車競技漫画。'},
    {title:'ドラゴン桜',author:'三田紀房',years:'2003–2007',genres:['学園','ドラマ'],blurb:'経営難の高校を立て直すため、弁護士の桜木建二が生徒たちを東大合格へ導く特別クラスを作る。勉強法や受験制度を題材に、教師と生徒が自分の進路や努力の仕方を考えていく学園ドラマ。'},
    {title:'巨人の星',author:'原作：梶原一騎／作画：川崎のぼる',years:'1966–1971',genres:['スポーツ','ドラマ'],blurb:'父・星一徹の厳しい指導を受けた星飛雄馬が、プロ野球選手を目指して努力する。ライバルとの対決や家族との葛藤を重ね、野球に人生を懸ける人々の熱意と苦悩を描いたスポ根漫画の代表作。'},
    {title:'ワンパンマン',author:'原作：ONE／作画：村田雄介',years:'2012–',genres:['バトル','コメディ'],blurb:'どんな敵も一撃で倒してしまうヒーロー、サイタマの日常と戦いを描く。圧倒的な強さを持つ本人の淡々とした暮らしと、怪人やヒーロー協会をめぐる大規模な戦いを並べ、ヒーローものの定番を軽妙にひねる。'},
    {title:'僕のヒーローアカデミア',author:'堀越耕平',years:'2014–2024',genres:['バトル','学園'],blurb:'多くの人が「個性」と呼ばれる能力を持つ世界で、無個性だった緑谷出久がヒーローを目指す。雄英高校で仲間と学びながら、社会を脅かす敵と向き合い、力の使い方やヒーローの責任を考えていく学園アクション。'},
    {title:'君に届け',author:'椎名軽穂',years:'2005–2017',genres:['恋愛','学園'],blurb:'見た目の印象から誤解されがちな黒沼爽子が、クラスメイトとの交流を通して少しずつ心を開く。友情や恋愛、進路の悩みを丁寧に追い、相手に気持ちを伝えることと自分らしさを見つける過程を描いた青春漫画。'},
    {title:'ルパン三世',author:'モンキー・パンチ',years:'1967–1969',genres:['アクション','コメディ'],blurb:'怪盗アルセーヌ・ルパンの孫、ルパン三世が仲間とともに大胆な盗みを企てる。次元大介、石川五ェ門、峰不二子、銭形警部らとの駆け引きを軸に、軽妙さとハードボイルドな雰囲気を併せ持つアクション漫画。'},
    {title:'天才バカボン',author:'赤塚不二夫',years:'1967–',genres:['コメディ','日常'],blurb:'バカボンのパパと家族、町の人々が巻き起こす予想外の騒動を描くギャグ漫画。常識をひっくり返す言動や独特の間を積み重ね、ナンセンスな笑いの中に人情味のあるエピソードも織り込んでいる。'},
    {title:'ガラスの仮面',author:'美内すずえ',years:'1976–',genres:['ドラマ','芸能'],blurb:'演劇に強く惹かれた北島マヤが、女優として舞台に立つため厳しい稽古と役作りに挑む。ライバルの姫川亜弓や師匠の月影千草との関係を通じ、名作舞台への挑戦と表現者としての成長を描く演劇漫画。'},
    {title:'シティーハンター',author:'北条司',years:'1985–1991',genres:['アクション','コメディ'],blurb:'新宿を拠点に活動するスイーパー、冴羽獠が依頼人を守り、さまざまな事件を解決する。相棒の槇村香との掛け合いを交えながら、都会の裏社会を舞台にした銃撃戦、護衛任務、人間ドラマを描く。'},
    {title:'金田一少年の事件簿',author:'原作：金成陽三郎・天樹征丸／作画：さとうふみや',years:'1992–',genres:['ミステリー','サスペンス'],blurb:'名探偵・金田一耕助の孫である高校生、金田一一が難事件に挑む本格ミステリー。閉ざされた場所で起こる連続事件や巧妙なトリックを、幼なじみの七瀬美雪や剣持警部らとともに推理していく。'},
    {title:'カイジ',author:'福本伸行',years:'1996–',genres:['サスペンス','ドラマ'],blurb:'借金を背負った伊藤開司が、人生を立て直すため命運を賭けたギャンブルに挑む。限られた道具やルールを読み合う心理戦を通じて、追い詰められた人間の欲望、判断、仲間との駆け引きを描くシリーズ。'},
    {title:'ゴールデンカムイ',author:'野田サトル',years:'2014–2022',genres:['冒険','歴史'],blurb:'日露戦争から帰還した杉元佐一は、北海道に隠された金塊の手掛かりを求め、アイヌの少女アシㇼパと行動をともにする。埋蔵金を追う人々の争いを軸に、明治期の北海道、アイヌ文化、狩猟や食の知識を織り込んだ冒険譚。'},
    {title:'美少女戦士セーラームーン',author:'武内直子',years:'1991–1997',genres:['バトル','恋愛'],blurb:'月野うさぎがセーラー戦士として仲間と出会い、地球や大切な人を守るために戦う。変身ヒロインの活躍に友情や恋愛、前世から続く物語を重ね、少女漫画とチームアクションを結びつけたシリーズ。'},
    {title:'DRAGON QUEST -ダイの大冒険-',author:'原作：三条陸／作画：稲田浩司',years:'1989–1996',genres:['冒険','ファンタジー'],blurb:'魔王を倒した勇者に憧れる少年ダイが、仲間とともに新たな脅威へ立ち向かう。ゲーム『ドラゴンクエスト』の世界観を土台に、修行、仲間との連携、強敵との戦いを通じて勇者として成長する姿を描く。'},
    {title:'花より男子',author:'神尾葉子',years:'1992–2004',genres:['恋愛','学園'],blurb:'裕福な生徒が集まる英徳学園に通う牧野つくしが、学園を牛耳るF4と出会う。境遇の違いや周囲の圧力に負けず、自分の意見を貫くつくしと道明寺司らの関係が変化していく学園ラブコメディ。'},
    {title:'ブルーロック',author:'原作：金城宗幸／作画：ノ村優介',years:'2018–',genres:['スポーツ','サスペンス'],blurb:'ワールドカップ優勝を目指す日本が、全国から集めた高校生ストライカーを育成施設「ブルーロック」に招集する。脱落を賭けた選考と試合の中で、潔世一たちが自分の武器を見つけ、ゴールを奪うエゴを磨いていくサッカー漫画。'},
    {title:'幽☆遊☆白書',author:'冨樫義博',years:'1990–1994',genres:['バトル','冒険'],blurb:'不良中学生の浦飯幽助が、ある出来事をきっかけに霊界探偵となり、人間界と魔界の事件に関わる。仲間や強敵との出会いを重ね、霊界探偵編から大規模な武術大会まで、戦いを通じた成長と友情を描く。'},
    {title:'はだしのゲン',author:'中沢啓治',years:'1973–1987',genres:['歴史','ドラマ'],blurb:'戦時下の広島で暮らす少年・中岡ゲンが、原爆投下とその後の生活を経験する。作者自身の体験をもとに、戦争が家族や町に与えた被害、困難な状況でも生きようとする人々を描いた戦争漫画。'}
  ];
  const genres=['すべて',...new Set(works.flatMap(w=>w.genres))];
  const cards=document.querySelector('#cards'),search=document.querySelector('#search'),count=document.querySelector('#count'),filters=document.querySelector('#genres'),pageSizeSelect=document.querySelector('#page-size'),pageNav=document.querySelector('#catalog-pages');
  let selected='すべて',page=1,pageSize=10;
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  genres.forEach(g=>{const b=document.createElement('button');b.type='button';b.className='filter';b.textContent=g;b.setAttribute('aria-pressed',String(g===selected));b.addEventListener('click',()=>{selected=g;page=1;filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});filters.append(b)});
  function drawPages(total){
    pageNav.replaceChildren();if(total<2){pageNav.hidden=true;return}pageNav.hidden=false;
    const add=(label,target,{disabled=false,current=false,ellipsis=false}={})=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled;if(current)b.setAttribute('aria-current','page');if(ellipsis){b.className='ellipsis';b.disabled=true}if(!disabled&&!ellipsis)b.addEventListener('click',()=>{page=target;render();document.querySelector('.results').scrollIntoView({block:'start',behavior:'smooth'})});pageNav.append(b)};
    add('‹',page-1,{disabled:page===1});
    const visible=new Set([1,total,page-1,page,page+1]);if(page<=3)for(let n=1;n<=Math.min(5,total);n++)visible.add(n);if(page>=total-2)for(let n=Math.max(1,total-4);n<=total;n++)visible.add(n);
    let previous=0;for(const n of [...visible].filter(n=>n>=1&&n<=total).sort((a,b)=>a-b)){if(previous&&n-previous>1)add('…',0,{ellipsis:true});add(String(n),n,{current:n===page});previous=n}
    add('›',page+1,{disabled:page===total});
  }
  function render(){
    const q=search.value.trim().toLocaleLowerCase();const visible=works.filter(w=>(selected==='すべて'||w.genres.includes(selected))&&(!q||[w.title,w.author,w.years,w.blurb,...w.genres].join(' ').toLocaleLowerCase().includes(q)));
    const totalPages=Math.max(1,Math.ceil(visible.length/pageSize));page=Math.min(page,totalPages);const start=(page-1)*pageSize;const items=visible.slice(start,start+pageSize);
    count.textContent=visible.length?`${start+1}〜${Math.min(start+pageSize,visible.length)}件 / ${visible.length}作品`:'0作品';
    cards.innerHTML=items.length?items.map((w,i)=>`<article class="card"><div class="cover"><b>WORKS / ${String(start+i+1).padStart(3,'0')}</b><span>漫</span></div><div class="card-content"><h2>${escape(w.title)}</h2><div class="meta">${escape(w.author)} · ${escape(w.years)}</div><p>${escape(w.blurb)}</p><div class="tags">${w.genres.map(g=>`<span class="tag">${escape(g)}</span>`).join('')}</div></div></article>`).join(''):'<div class="empty">条件に合う作品がありません。検索語を変えてください。</div>';
    drawPages(totalPages);
  }
  pageSizeSelect.addEventListener('change',()=>{pageSize=Number(pageSizeSelect.value);page=1;render()});
  search.addEventListener('input',()=>{page=1;render()});render();
})();
