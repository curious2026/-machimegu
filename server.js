// ═══════════════════════════════════════════════════════════════
// 街巡 server.js v92（2026-12-29 JST：順位と数字を本物の表に＝AIの読み取りで消えないように／ページの更新日を出す）
// 前の版 v91（2026-12-29 JST：都道府県ページに紹介文＝station_guides.json の pref）
// 前の版 v84（2026-12-27 JST：押せる印を2種類に統一。カードと一覧＝丸い矢印／文字のボタン＝小さな矢印。design.js の「押せる印」）
// 前の版 v75（2026-12-26 JST：ページはいつも最新を出す・めぐぴょんはカードの上に立つ）
// ─────────────────────────────────────────────
// v74b → v75（ともき・2026-12-26 スクショ3枚）：直したのに前の画面が出ていた（1時間おぼえさせる設定だった）
//
// 前の版 v74（2026-12-26 JST：見た目の作り直し。部品は design.js、路線の色と並びは line_info.json）
// ─────────────────────────────────────────────
// v73 → v74（ともき・2026-12-26「可愛くてセンスあって、もっとページを次々開きたくなるHPに」）：
//   ・路線・市区町村・県・ランキングも「駅名標」から始まる。左右でとなりへ
//   ・街なみ（駅を並べて街力の高さのビル）・めぐぴょん付きの紹介文・メダルの上位3駅・つぎの路線や街のカード
//   ・戻すときは、このまえの版（v73）の server.js に差し替えるだけでよい
//
// 前の版 v73（2026-12-26 JST：計算の説明とデータ元の注釈を、一覧の下へ）
// ─────────────────────────────────────────────
// v72 → v73（ともき・2026-12-26「重要な情報でなくただの注釈なんだから、ランキングの下で良くない？」）：
//   路線・市区町村・県・全国ランキング・特集・トップの「データ元」「〜で並べました」を一覧の下に移した。
//   駅ページは前から「街力の内訳」の下なので変えていない。
//
// 前の版 v72（2026-12-25 JST：駅ページは文章を先に・題名にその街のひとこと・路線と市区町村の紹介文・地方の自動切り替え・パンくず・更新日）
// v71 → v72（ともき・2026-12-25 HPの提案から採用）：
//   ・駅ページ：「この街のこと」（文章）を、街力の内訳（数字）より前へ。
//   ・駅ページの題名：「街力○点・○ランク」をやめて、その駅だけのひとことに（点数は説明文の後ろに残る）。
//     全国に同じ名前の駅がある駅は、県を読みの横に置く。
//   ・路線・市区町村ページ：station_guides.json の紹介文を、順位表より前に出す（無いページは今までどおり）。
//   ・地方の自動切り替え：Cloudflare を通っていないので位置ヘッダーが届かず、初めての人は全員「関東」だった。
//     → 見た駅・市区町村・県のページの地方をブラウザに覚えて（mm_region_auto）、トップなどで使う。自分で選んだタブが優先。
//   ・パンくず（見出しの上の「トップ › 東京都 › 江東区」）を、駅ページ以外でも Google に構造化データで伝える。
//   ・サイトマップの更新日：全ページ同じ日だったのを、中身が変わったページだけ新しい日にする（CACHE_DIR/page_dates.json に控える）。
//   ・県ページの見出し「街力TOP30」→ 実際に出している数に。
//   ★/api/health の server を v72 に。guides（紹介文のある路線・市区町村の数と版）を足した。
// ─────────────────────────────────────────────────
// （以下 v71 の見出し）
// 街巡 server.js v71（2026-12-25 JST：アクセス制限を1人ずつ数える・ページの制限を1分600回に）
// v70 → v71（Search Console に「他の 4xx」「5xx」が出た件）：
//   ・制限が Railway の中継ごと＝みんなの合計で数えられていた（req.ip が中継の番号になる）。
//     合計が1分100回を超えると、Google の巡回も利用者も 429 で締め出されていた。
//     → 本当の相手の番号（X-Real-IP。Railway が必ず付け直すので、なりすませない）で1人ずつ数える。
//   ・検索から来る人が見るページ（駅・路線・市区町村・県・特集・ランキングなど）は1分600回まで（pageLimiter）。API は今までどおり。
//   ・締め出したときの返事をブラウザに覚えさせない（10分間ずっと見られなくなっていた）。
//   ★/api/health の server を v71 に。
// ─────────────────────────────────────────────────
// （以下 v70 の見出し）
// 街巡 server.js v70（2026-12-21 JST：年間チャートの数え始めの言い方 from を配る）
// v69 → v70（ともき・2026-12-21「1月1日からではなく、リリース日（9月1日）からの表示に」）：
//   year_top_YYYY.json の from（例「9月1日（リリース日）」）をそのまま /api/year-top で返す。アプリ 4.4.0〜が読む
// ─────────────────────────────────────────────────
// （以下 v69 の見出し）
// 街巡 server.js v69（2026-12-18 JST：温泉の特集に「バスで行く名湯」）
// v68 → v69（ともき・2026-12-18「湯河原や熱海が入ってないのは駅から遠いから？栃木や群馬に有名な温泉たくさんあるけど」）：
//   ・歩いて行ける温泉地に、湯河原・渋（湯田中）・嬉野を足した（駅から徒歩20〜30分。名前の横に「駅から徒歩約○分」）。
//   ・駅から歩くには遠い名湯（草津・伊香保・四万・那須湯本・塩原・奥日光湯元・湯西川・登別・銀山・修善寺・野沢・山代・山中・白浜）は、
//     厳選の bus（例「駅前からバスで約25分」）を付けて、特集ページの下に「🚌 駅からバスで行く名湯」として別に並べる。
//     「駅から歩ける○選」の数・トップの3つ・季節の欄には入れない。駅のページの「季節の楽しみ」にはバスの時間を添えて出す。
// （以下 v68 の説明）
// v67 → v68（ともき・2026-12-17「温泉ランキングがしょぼい。スーパー銭湯みたいなところ入ってない？せめて写真を」）：
//   ・温泉の特集は厳選だけにした（curatedOnly）。今までは駅のひとことに「温泉」の字があれば拾っていたので、
//     温泉地への乗りかえ駅（電鉄富山・米子など）や、街なかの日帰り施設・銭湯まで入っていた。
//   ・厳選から、スーパー銭湯・日帰り施設（祭の湯・極楽湯・平和島・スパワールド・もえぎの湯）を外し、
//     駅から歩いて行ける温泉地を足した（features_curated.json の version 2026-12-17）。足した温泉地には写真も付けた。
//   ・並びは、全国に名の知れた温泉地（fame:1）を先に、そのあとを最寄り駅の街力順（fame）。ページにも明記。
//   ・★年間チャート（ともき 2026-12-17）：/api/year-top?y=2026 で year_top_2026.json を配る。
//     12/21 の朝に ともきの year_top.js save で作ったファイルをリポジトリ直下に置く（無いあいだは ok:false）。
//     中身は駅ごとの回数と人数だけ（人の名前・uid は持たない）。アプリの「2026年 みんなが歩いた駅」が読む。
//   ・★初詣も同じ（ともき 2026-12-17 レビュー①）：厳選だけ・名の知れた社寺を先に（fame:1）。
//   ★/api/health の server を v68 に。
// （以下 v67）街巡 server.js v67（2026-11-26 JST：都電荒川線の早稲田を別の駅「早稲田（都電）」に／全国8,981駅）
// v66 → v67（ともき・2026-11-26）：東西線の早稲田と都電の早稲田停留場は600mほど離れているので、都電の停留場を
//   新しい駅「早稲田（都電）_東京都」として足した（同じ名前の駅は（会社名）で見分ける、いままでの決まりどおり）。
//   東西線の「早稲田」から都電荒川線を外した。画面に出る「全国8,980駅」を「全国8,981駅」に。★/api/health の server を v67 に。
// 街巡 server.js v66（2026-11-18 JST：「福井駅駅」→「福井駅電停」）
// v65 → v66（ともき・2026-11-18）：正式な名前が「○○駅」の路面電車の電停（福井駅・富山駅・高岡駅・広島駅・横川駅・松山市駅）に
//   「駅」を足して「福井駅駅」になっていた。ekiName() で「福井駅電停」に。湖遊館新駅はそのまま。★/api/health の server を v66 に。
// （以下 v65）街巡 server.js v65（2026-11-02 JST：アプリを友だちに教えるリンク machimegu.com/app）
// v64 → v65（ともき・2026-11-02）：/app を足した。iPhone は App Store、Android は Google Play へそのまま移る。
//   パソコンとリンクの下見（bot）には、アイコンとストアのバッジのページ（noindex）。★/api/health の server を v65 に。
// （以下 v64）街巡 server.js v64（2026-10-28 JST：トップの「アプリの画面」を10枚まで）
// v63 → v64（ともき指摘）：ストアの写真は9枚あるのに、トップには8枚までしか出していなかった（Duo の2枚目が漏れ）。
//   App Store の写真は1つの版で最大10枚なので、10枚まで出す。★/api/health の server を v64 に。
// （以下 v63）街巡 server.js v63（2026-10-25 JST：公園の特集を関東・近畿50選に／登山口・公園に写真）
// v62 → v63：
//   ★厳選だけの特集（登山口・公園）は、地方別ページに最大50まで出す（今までは30で切っていた）。
//     公園：関東50・近畿50・北海道東北30・中部30・九州沖縄30・中国15・四国5（features_curated.json 2026-10-25p）。
//   ★登山口・公園の写真（feature_photos.json の yama:／koen: ・Wikimedia Commons の自由ライセンスだけ）。
//   ★/api/health の server を v63 に。
// （以下は v62 のときの説明）
// 街巡 server.js v62（2026-10-25 JST：お店の種類の内訳（円グラフ）／「ボーナス」→「魅力」）
// v61 → v62：
//   ★お店の種類の内訳（ともき発案 2026-10-25・アプリは 3.0.1）。
//     ・Overture の細かい種類（taxonomy.primary）も数え、軸ごとに「和食・居酒屋・カフェ…」「コンビニ・美容室…」へまとめる（SUB_GROUPS）。
//     ・点数・ランク・店の数は今までどおり（4軸の数え方は1文字も変えていない）。内訳は割合（目安）だけ見せる。
//     ・起動3分後から、全駅×3半径（約2.7万回）の内訳を裏で数える（7時間ほど・再起動しても続きから・点数はさわらない）。
//       進み具合は /api/health の breakdown（have／total）。四半期の再計算が始まったら止まり、再計算が内訳も数える。
//     ・アプリ用 /api/breakdown?id=駅キー&r=半径。まだの駅は 404（アプリは「集計中」と出す）。
//     ・HP の駅ページ「街力の内訳」：数え終えた駅は、飲食・商業・生活・医療を押すと円グラフが開く（JSなし・details）。
//   ★5つ目の軸の名前：App Store の版が 3.0.1 以上になったら、HP でも「ボーナス」→「魅力」に自動で切り替わる（axisLabel）。
//   ★/api/health の server を v62 に。
// （以下は v61 のときの説明）
// 街巡 server.js v61（2026-10-25 JST：花火の特集を秋も真ん中あたりに）
// v60 → v61：
//   ★「ほかの特集」の並びで、花火を 8/21〜11/30 も一番下に落とさず真ん中あたりに（秋の花火大会が増えたため・ともき指示）。
//   ★/api/health の server を v61 に。中身はほかは v60 と同じ（v60 は渡したが上げていない）。
// （以下は v60 のときの説明）
// 街巡 server.js v60（2026-10-25 JST：特集「公園が近い駅」）
// v59 → v60：
//   ★特集に 🌳「公園が近い駅」（/feature/koen）を足した（ともき決定 2026-10-25）。
//     ・載せるのは名園・歴史公園・大きな都市公園など「わざわざ行きたい公園」だけ。駅から入口まで徒歩おおむね15分以内。
//     ・登山口と同じく厳選リストだけ（only）。各地方5の倍数でそろえる。
//   ★「ほかの特集」のリンクの並びを、いつも同じ順から「今どきの順」に（ともき指示 2026-10-25「よく考えて」）。
//     ・季節の特集：いま見頃のもの（例：12月の温泉と初詣）は上、次に来る季節ほど上（何日後に始まるかで点数）。
//     ・通年の特集：月ごとの点数（登山口は春と秋、公園は花の春と紅葉の秋、商店街は年末、お城はいつでも）。
//     ・花火は 8/21〜11/30 も真ん中あたり（秋の花火大会が増えたため・ともき指示）。
//     ・点数の高い順に並べる。トップの季節の特集の下と、各特集ページの「ほかの特集」が同じ並びになる。
//   ★/api/health の server を v60 に。
// （以下は v59 のときの説明）
// 街巡 server.js v59（2026-10-25 JST：特集「登山口まで歩ける駅」）
// v58 → v59：
//   ★特集に ⛰️「登山口まで歩ける駅」（/feature/yama）を足した（ともき決定 2026-10-25）。
//     ・載せるのは「ちゃんとした山の、ちゃんとした登山口」だけ。駅から登山口まで徒歩おおむね30分以内・バスやタクシーなし。
//     ・厳選リスト（features_curated.json の yama）だけで作る。駅コメントからの自動の拾い上げはしない（only）。
//     ・名所名＝山の名前、access＝登山口までの徒歩、note＝登山口とコースのひとこと。📍地図は登山口（e.map）を開く。
//   ★/api/health の server を v59 に。
// （以下は v58 のときの説明）
// 街巡 server.js v58（2026-10-25 JST：Android アプリから駅ページが開けない不具合の対策）
// v57 → v58：
//   ★Android のアプリで駅パネルの「さらに詳細に見る」を押しても、駅ページが開かなかった（ともき発見 2026-10-25）。
//     原因：/station/ はアプリ自身の App Link（AndroidManifest の autoVerify）なので、アプリが開こうとすると
//     Android がブラウザではなく「まちめぐ」に戻してしまう（同じ駅パネルが出るだけ）。iPhone は起きない。
//   ★/app/station/:pref/:name を足した。中身は /station/ と同じ駅ページ。Android アプリ（3.0.0+73〜）はこちらを開く。
//     ・canonical・og:url・構造化データは今までどおり /station/（検索の評価は分かれない）。X-Robots-Tag: noindex も付ける。
//     ・このページの中の「となりの駅」などの駅リンクも /app/station/ に書き換える（タブの中で駅ページを回れるように）。
//     ・GA4 では /app/station/〜 として数えられる＝Android アプリから来た人の数がそのまま分かる。
//   ★/api/health の server を v58 に。
// （以下は v57 のときの説明）
// 街巡 server.js v57（2026-10-15 JST：駅データの整理＝廃止13駅を外す・改名2駅・大阪空港を大阪府へ／全国8,980駅）
// v56 → v57：
//   ★駅の数を「全国8,993駅」から「全国8,980駅」に（廃止された13駅を外した。ともき決定 2026-10-15）。
//   ★よくある質問に「対応している駅の数は？」＝いま営業している駅だけ・乗り換え駅は1駅と数えて8,980駅（路線ごとに数えると約1万駅）。
//   ★改名した駅（川村→相良十島・東多良木→多良木青蓮寺）と県を付け替えた駅（大阪空港 兵庫県→大阪府）は、
//     旧URLから新しい駅ページへ301で転送（MOVED_STATIONS）。廃止した13駅は今までどおり「見つかりませんでした」の案内。
//   ★一緒に上げるファイル：stations.json・station_text.json・station_about.json・station_yomi.json・station_neighbors.json。
//   ★/api/health の server を v57 に。
// （以下は v56 のときの説明）
// 街巡 server.js v56（2026-10-11 JST：どのページにも検索窓／自分のPCをアクセス解析から外す）
// v55 → v56：
//   ★全ページの最上段（タイトルと「HOME画面へ」のあいだ）に検索窓。薄い字で「駅名・路線名・市区町村」。
//     スマホの幅ではタイトルの下の行に回る。ともき指示 2026-10-11。
//   ★/search を広げた：駅名ぴったり1つ→駅ページ／路線名ぴったり→路線ランキング／県名→県のページ／
//     市区町村名ぴったり（1県だけ）→市区町村のページ。どれでもなければ「路線・市区町村・駅」の候補を一覧で出す。
//   ★/ga-off を開くと、そのブラウザからのアクセスを GA4 に数えなくなる（/ga-on で元に戻す）。
//     ブラウザごとの設定なので、Safari と Chrome を両方使うなら両方で1回ずつ開く。
//   ★/api/health の server を v56 に。
// （以下は v55 のときの説明）
// 街巡 server.js v55（2026-10-11 JST：駅ページの見出しにもふりがな）
// v54 → v55：
//   ★駅ページの見出し（h1）にも読みを小さく添える（例「東陽町駅（とうようちょう）はどんな街？」）。ともき決定 2026-10-11。
//   ★/api/health の server を v55 に。ほかは v54 と同じ。
// v53 → v54：
//   ★駅ページの <title> に読みを入れる（例「東陽町駅（とうようちょう・東京都）はどんな街？」）。
//     Search Console で「○○ 読み方」の検索が多かったため（ともき決定 2026-10-11）。読みの無い駅は今までどおり。
//   ★/api/health の server を v54 に。ほかは v53 と同じ。
// v52 → v53：
//   ★2.5.0 が App Store に出て11時間たっても、サーバは 2.4.1 のままだった（/api/health の store）。
//     Apple の窓口（iTunes Lookup）は途中で答えを覚えていて、場所によって古い版を返すことがある。
//     → 毎回ちがう番号をURLの後ろに付けて、覚えてある古い答えを使わせない。
//     → いちど新しい版を見たら、あとで古い版が返ってきても戻さない。
//   ★/api/health の server を v53 に。ほかは v52 と同じ。
// ───────────────────────────────────────────────────────────────
// （以下は v52 のときの説明）
// v51 → v52：
//   ①「路線ごとの隣の駅」＝路線名のあとで折り返し、駅の並び（前の駅 ← この駅 → 次の駅）を1行に。
//      幅があれば路線名と並びが同じ行にのる（あいだに半角スペース）。
//      ★駅ページは NB_CSS を読んでおらず、.nb{display:inline-block}（特集用）だけが効いて全部がベタ並びだった。
//        駅ページ用のクラス nbl を作り、特集用の .nb とぶつからないようにした。
//   ②点数の下の「街力（駅から500m以内の…1,000点満点）」の説明を消した（下の内訳に説明がある）。
//   ③「この駅のカード、アプリで集められます」の帯（INTRO_BAR）を駅ページから外した。
//      かわりにヘッダーの「アプリの紹介」を「HOME画面へ」に（行き先は今までと同じトップ）。
//   ④X・インスタのボタン＝ひとこと（最新情報をGET！／街の風景をシェア中）を上、アカウント名を下に。
//   ⑤いちばん下の行を「© 街巡-まちめぐ-製作委員会」に。
//   ★/api/health の server を v52 に。ほかは v51 と同じ。
// ── 以下 v51 までの記録 ──
// v51（2026-10-05 JST：駅ページに「街の紹介文」を出せるようにした）
// v50 → v51（ともき発案・2026-10-05）：Search Console を見たら、表示の9割が「駅名だけ」の検索で、
//   狙っている「○○駅 どんな街」ではほとんど出ていなかった。駅ページに、その街を言葉で伝える文章が
//   20字のコメント2〜3本しか無かったため。
//   ★station_about.json（リポジトリの一番上）に駅ごとの紹介文（成り立ち・人物・いまの街。200字前後）を
//     置くと、駅ページの「この街のこと」のいちばん上に出す。
//     ・形：{ "schema":1, "version":"...", "about": { "東陽町_東京都": "文章", ... } }
//     ・文章が無い駅は、今までと1文字も変わらない（20字コメントだけ）。
//     ・ファイルが無い／こわれている → 紹介文なしで今までどおり動く。
//     ・1駅 600字まで。空・文字でない値は捨てる。
//   ★紹介文がある駅は、検索結果の説明文（meta description）と構造化データにも紹介文の頭を使う。
//   ★/api/health の server を v51 にし、about（紹介文のある駅の数と版）を足した。
//   ★変えたのは、読み込み・駅ページの「この街のこと」・説明文・health だけ。
// v49 → v50（2026-10-05 JST：特集の写真を「特集ごと」に持てるようにした）
// v49 → v50（ともき指摘・2026-10-05）：紅葉の特集に、紅葉でない写真（夏・桜・ツツジ・雪）が出ていた。
//   写真は「駅ID|名所名」で1枚だけ持っていたので、桜と紅葉の両方に出る名所（新宿御苑・井の頭公園）は
//   同じ1枚（桜）が紅葉の特集にも出ていた。
//   ★feature_photos.json に「特集名:駅ID|名所名」（例 momiji:吉祥寺_東京都|井の頭恩賜公園）があれば、
//     その特集ではそちらを先に使う。無ければ今までどおり「駅ID|名所名」の1枚。
//   ★変えたのは featurePhoto() と、その呼び出し3か所だけ。v49 の中身（下）はそのまま入っている。
// v48 → v49（2026-10-04 JST：アップデート履歴を「App Store に出た瞬間」に自動で出す）
// v48 → v49（ともき指摘・2026-10-04）：アプリは 2.4.1 なのに HP の履歴が 2.3.0 のままだった。
//   今までは「公開されたら報告 → クロが updates.json を作る → GitHub に上げる」の後出しで、
//   次の版の開発に入っていて忘れていた。
//   ★申請と同時に updates.json を上げておけるようにした。
//     ・新しい版は公開日 d を書かずに上げる（＝まだ公開されていない版）。
//     ・サーバは1時間ごとに App Store の版を見ている（v13 からある仕組み）。
//       その版が App Store に出たら、HP とアプリ内の履歴に自動で出す。
//       公開日も App Store の日付（日本時間）を自動で入れる。出るまでは隠す。
//     ・d が書いてある版は今までどおり、そのまま出す（過去の版・Android だけの版）。
//     ・App Store に聞けないときは、前に分かっていた結果のまま（出したものは消さない）。
//   ★変えたのは visibleUpdates() と、それを使う /api/updates・updatesBlock() だけ。
// v47 → v48（2026-10-01 JST：「カードを集める散歩」→「カードを集める散歩アプリ」に統一）
// v44 → v45（ともき指摘）：トップの「秋の特集」の3件にも、特集ページと同じ写真を右に出す。
//   出典の小さな一行も同じく付ける（CC BY 系は写真を出す場所ごとに表記が要るため）。
// （v44）特集に写真・見本の札を外す
// v43 → v44（ともき指摘）：
//   ①トップの「こんな街が、1枚のカードに」の札（意外な一面／歴史の街／おしゃれな街）を外す。
//     選定のための分類で、表に出すものではない。
//   ②特集ページの各名所の右側（空いていた所）に写真。写真はリポジトリ直下の
//     feature_photos.json（新規）から読む。Wikimedia Commons の自由ライセンス（CC BY／CC BY-SA／CC0／パブリックドメイン）
//     の写真だけを使い、写真の下に撮影者・ライセンス・元ページへのリンクを必ず出す（CC BY 系の条件）。
//     画像は Wikimedia の配信（upload／thumb.wikimedia.org）の500px版を直接読む（1枚50〜80KB・遅延読み込み）。
//     スマホでは名所名の下に写真。ファイルが無ければ今までどおり（壊れない）。
// v42 → v43（ともき指摘）：アップデート履歴の各版に公開日（日本時間）を出す。
//   updates.json の各版に d:"2026-09-27" を持たせ、見出しの右に「2026年9月27日」と表示。
//   日付は App Store の公開日（日本時間）にそろえる。Androidのみの版は Play の公開日。
//   d が無い版は日付を出さないだけ（壊れない）。
// （v42）アップデート履歴を畳む
// v41 → v42（ともき指摘）：トップには最新の版だけを出し、それより前は「過去のアップデート一覧」を
//   押したときだけ開く（興味の無い人がスクロールしても「さあ、街にでよう」に早く着くように）。
// （v41）トップへの導線・アップデート履歴
// v40 → v41（ともき案）：
//   ①トップ（アプリの説明）へすぐ飛べる導線：どのページもヘッダーに「アプリの紹介」、
//     駅ページは点数のすぐ下に案内帯、ページ下の案内とスマホの下の帯に「くわしく見る」。
//   ②アップデート履歴：リポジトリ直下の updates.json を /api/updates で配り、
//     トップに「アップデート履歴」（最新は開く・それより前は版ごとに折りたたみ・重要な行は太字）。
//     アプリ（2.2.0〜）の設定も同じ /api/updates を読む＝ファイルに1つ足せば両方に出る。
// （v40）トップの季節の特集の体裁
// v39 → v40：トップの「季節の特集」を特集ページと同じ見せ方に（名所名が主役・見頃の札・丸いボタン）。
//   見出しは「🍁 秋の特集」「関東の紅葉・イチョウ」のまとまりでしか改行しない。
// （v39）「アプリで開く」の証明ファイル
// v38 → v39：駅ページのリンクをアプリで開けるように、所有の証明ファイルを2つ置いた。
//   /.well-known/assetlinks.json（Android）… パッケージ com.machimegu.app と署名の SHA-256（Play のアプリ署名鍵＋アップロード鍵）
//   /.well-known/apple-app-site-association（iPhone）… 9R9AH357S3.com.machimegu.app、対象は /station/* だけ
//   ★アプリ側（次の版）が入るまでは何も起きない。置いておくだけなら安全。
// （v38）体裁の見直し
// v37 → v38（ともき指摘）：
//   ・トップの見本3駅：カードの高さをそろえる。長い駅名（5文字以上）は字を小さくして1行に。
//   ・特集の見出し：「駅から歩ける」の札は1行目に単独、題名は「関東の／紅葉・イチョウ／30選」の
//     まとまりでしか改行しない（「イチョ」で切れない）。
//   ・特集の一覧：名所名 → 最寄り駅・都府県 → ひとこと → 見頃と2つのボタン（駅のページ／地図）の4段に整理。
// （v37）計測・相互リンク・地図・年つき題名・迷子救済
// v36 → v37（ともき採用）：
//   ①ストアボタンの計測を細かく：store_click に「どこで押したか（place）」「どのページか（page_type）」。
//     Google Play へのリンクに参照元（utm_source=machimegu.com）を付け、Play Console の獲得レポートで HP 経由が見える。
//     App Store は Railway の APPSTORE_PT（App Store Connect のキャンペーンリンクの pt）を入れたときだけ ct=hp を付ける。
//   ②駅ページに「季節の楽しみ」：その駅が特集（紅葉・桜など）に入っていれば、名所と地方別特集へのリンク。
//   ③特集の名所に「地図で見る」（Googleマップの検索リンク）。
//   ④特集の題名に年（【2026年】）を自動で。初詣は10月以降なら翌年。特集にも ItemList の構造化データ。
//   ⑤駅が見つからないとき、似た名前の駅の候補と検索欄を出す（「東陽町駅」のような「駅」付きは自動で転送）。
// （v36）トップの見本3駅と街力TOP12も地方別に
// v35 → v36（ともき案）：
//   ・「こんな街が、1枚のカードに」の3駅を地方ごとに（意外な一面のBランク・歴史の街・おしゃれな街）。
//   ・「街力の高い駅」TOP12 も見に来た人の地方で。見出しのすぐ下に地方タブ。
//   ・トップの作り置きを地方ごとに持つ（Map）。
// （v35）特集ページの整理
// v34 → v35（ともき指示）：
//   ・厳選の特集ページは「データ元」を出さない（並ぶのは名所。データ元は駅ページで出る）。
//   ・地方のタブは一覧の下へ（来た人の地方の一覧を先に見せる）。
//   ・並びの断りを「厳選◯選を最寄り駅の街力順（お店や施設の充実度）で並べたものです」に。
// （v34）「駅から歩ける」の札・公式サイトへのリンク
// v33 → v34：
//   ・厳選のある特集ページの見出しに「駅から歩ける」の札（ともき案。ふつうの紅葉サイトとの違い）。
//     題名も「駅から歩ける関東の紅葉・イチョウ30選」の形に。
//   ・乗り物が要る名所（宮島のフェリー、高野山のケーブルカー）は、その行に「駅から◯◯」と明記。
//   ・厳選データに url（公式サイト）があれば、名所の名前をリンクにする（別タブ・nofollow）。
// （v33）特集の並びは街力順と明記
// v32 → v33：特集の並びを「最寄り駅の街力の高い順」にそろえ、ページに明記した（ともき指示）。
//   選ぶのは厳選（名所）優先で最大30、並べる順番は街力。名所としてのおすすめ順ではない。
// （v32）地方ごとの出し分け・紅葉の厳選
// v31 → v32：
//   ・見に来た人の地方（7つ）で「今日の一駅」と季節の特集を出し分ける。
//     決め方：①画面の地方タブで選んだもの（クッキー mm_region）→②Cloudflare の位置ヘッダー
//     （cf-region-code / cf-region）→③無ければ関東。位置は接続元からの推測なので、タブで必ず変えられる。
//   ・特集に「地方別ページ」/feature/◯◯/kanto など（厳選リスト＋駅コメントから）。
//     厳選リストは features_curated.json（リポジトリ直下）。最初は紅葉（地方別に最大30）。
//   ・サイトマップに地方別の特集ページを追加。
// （v31）「数字で見る◯◯駅」を外す
// v30 → v31：駅ページの「数字で見る◯◯駅」を外した（ともき指摘）。
//   中身はすぐ下の「順位」「基本情報」と同じ数字の言い直しで、読む人には重複。
//   検索の評価は「新しい情報があるか」で決まり、同じ数字の言い直しでは増えない。
// （v30）検索対策の一式
// v29 → v30：
//   ・www付き（www.machimegu.com）は www無しへ301転送（503になっていた）
//   ・駅ページの説明文（検索結果の2行）を「その駅だけの一言」から始める
//   ・駅ページに「数字で見る◯◯駅」（順位・施設数・開業・利用者を文章で）＝ページごとに固有の中身
//   ・街力の「データ元」を、数字が出るところ（内訳・ランキング・一覧・トップ・特集）に明記
//   ・サイトマップを索引＋県ごと（47枚）に分け、更新日（lastmod）を付けた
//   ・路線・区・県の題名を「◯◯の駅ランキング」の形に（探す人の言葉に合わせる）
//   ・街並みの絵（ページの約8割＝94KB）を別ファイル（/img/scene*.svg）にして、ブラウザに覚えさせる
//   ・構造化データ：駅＝ページの住所・画像・市区町村、ランキング＝順位つき一覧（ItemList）
//   ・特集を2本追加：花火大会がある駅・初詣に行きたい駅
// （v29）トップの並びを元に戻す
// v28 → v29：トップの並びは v27 までの順（アプリの画面 → … → 使い方 → 駅を調べる → 街力の高い駅 → 都道府県）に戻した。
//   トップに来るのは「これ何のアプリ？」を知りたい人。回遊は駅ページ（8,980の入口）が担う（ともき判断）。
//   v28 の「ランキングをすべて見る →」ボタン・4つの太字・SNSのひとことは残す。
// （v28）トップを「調べる・比べる」から始める（並びは v29 で撤回）
// v27 → v28：
//   ・トップの並び：ヒーローの次に「駅を調べる」「街力の高い駅」「都道府県から探す」、
//     そのあとに「アプリの画面」以下（サイトの中を回ってもらうのを優先・ともき案）。
//   ・「街力の高い駅」の見出しの右に「ランキングをすべて見る →」を目立つボタンで。
//     下の4つ（飲食店が多い駅など）は太字。
//   ・X・インスタのボタンに、アプリと同じひとこと（最新情報をGET！／街の風景をシェア中）。
// （v27）HPの仕上げ
// v26 → v27：
//   ・駅名標の ← 前の駅／次の駅 → を、アプリ（2.0.0）と同じ「路線の並び順」に。
//     リポジトリ直下の station_neighbors.json を読む（無ければ従来どおり「近い2駅」）。
//   ・駅ページのスマホ下部に「◯◯駅のカードを、アプリで」の帯（×で閉じられる・
//     ページ下のアプリ紹介が見えている間は引っ込む）。
//   ・全ページに「↑ ページの先頭へ」「← 戻る」の丸いボタン（アプリと同じ使い勝手）。
//     「戻る」はサイト内から来たときだけ出す（検索から来た人を外へ戻さない）。
//   ・トップの「都道府県から探す」を地方ごとに畳む（押すと開く）。
//   ・トップの X・インスタのボタンが2回出ていたのを1回に（締めの箱の中だけ）。
// （v26）特集ページ・季節の入口
// v25 → v26：/feature/{momiji,onsen,sakura,umi,castle,shotengai}（駅コメントに書いてある駅だけ）。
//   トップに季節の特集（9〜11月は紅葉…）。フッター・サイトマップに追加。インスタのボタンの色を調整。
// （v25）
// v24 → v25：/pref/県（要約・TOP30・市区町村・路線）。県へのリンクとサイトマップを /pref/ に。
//   トップに「最新版のお知らせ」（App Store の版とリリースノートから自動）。X・インスタのボタンをブランドの色に。
// （v24）
// v23 → v24：トップと検索に「📍 今いる場所の近くの駅を見る」。/near で近い8駅（距離・街力・ひとこと）。
//   位置は約100mに丸めて送る・保存しない・noindex。
// （v23）
// v22 → v23：XとインスタのリンクをフッターとトップのCTAに＋公式アカウントの構造化データ（sameAs）。
//   トップに App Store のスクショ（自動で取得・横スクロール）。
//   Railway に GA4_MEASUREMENT_ID を入れると全ページでGA4が動き、ストア/SNSのボタンのクリックも記録。
// （v22）
// v21 → v22：駅名標の左右の駅名を大きく。トップに「今日の一駅」（毎日0時JSTに入れ替わる）と「よくある質問」。
//   構造化データ：アプリ（App Storeの★）・よくある質問・駅ページのパンくず。駅ページにパンくずを表示。
// （v21）昼の街並み…
// v20 → v21：昼の街並み（ホーム・駅名標・架線・電車・時計台・家）と夕方の街並み（誘いの枠）を生成。
//   使い方＝路線図、できること＝切符、順位＝駅ナンバリング風、区切り＝線路。Google Play のバッジを Apple と同じ高さに。
//   駅を調べるの候補を10都市に。
// v19 → v20：全ページを昼の空＋駅名標のデザインに（Zen Maru Gothic／明るい空色／ピンのオレンジ）。
//   トップ：駅名標の「街巡」→ 見出し → 見本の3駅 → できること → 使い方 → 駅を調べる → ランキング → 都道府県
//   駅ページ：駅名標（左右は同じ路線で近い駅）→ 街力 → 内訳 → …。「生活施設が多い駅」に改名。
// ───────────────────────────────────────────────────────────────
// （以下 v19 の説明）
// ═══════════════════════════════════════════════════════════════
// v18 → v19：/og/station/県/駅名.png（1200×630・駅名/ふりがな/街力/ランク/内訳/コメント）
//   駅ページに og:image と twitter:card=summary_large_image。
//   ★必要：package.json に "@resvg/resvg-js" ／ リポジトリ直下に MPLUSRounded1c-ExtraBold.ttf
//   ★どちらか無ければ画像を出さないだけで、ページとAPIは今までどおり動く
// ───────────────────────────────────────────────────────────────
// v47 → v48：HPの見出し・題名・ヘッダー・シェア画像の「駅で5分、カードを集める散歩」を「…散歩アプリ」に（ともき指摘・日本語として不自然）。
// v46 → v47：/about（運営者について）を追加しフッターからリンク。駅が1つだけの市区町村ページは noindex・サイトマップから外す
//   （駅ページとほぼ同じ中身の薄いページを減らす）。駅ページの「路線ごとの隣の駅」に、その駅自身の点数とランク。
// v45 → v46（SEO）：駅ページに「路線ごとの隣の駅」「同じ市区町村で街力が近い駅」、トップに「全国の主な駅」、
//   県・路線・市区町村・街力ランキングの題名に「栄えている駅・便利な駅」、県のページを100駅に、
//   県・路線・市区町村に順位つき一覧の構造化データ、全ページに twitter:card、末尾「/」の転送、ページの保存時間。
// v17 → v18：/ranking と /ranking/{machiryoku,food,shop,life,medical,sights,riders,oldest}（全国TOP100）
//   トップから入口。サイトマップに追加。
// ───────────────────────────────────────────────────────────────
// v16 → v17：/line/路線名 ・ /area/県/市区町村（街力ランキング＋要約＋制覇バッジ）
//   駅ページの順位欄から路線・県・市区町村へリンク。県の一覧に市区町村のリンク。サイトマップに追加。
// ───────────────────────────────────────────────────────────────
// v15 → v16 の変更点（2026-09-23 スレ44）：
//   ★「/」＝アプリの公式紹介ページ（できること・駅検索・TOP12・都道府県・使い方・ストア）
//     旧TWA版は /index.html としてそのまま残す（express.static の index:false）
//   ★/search?q=駅名（1駅ならその駅ページへ、同名や部分一致は一覧）／/search?pref=県（街力順）
//   ★/privacy.html・/terms.html など public の中身は今までどおり
// ───────────────────────────────────────────────────────────────
// v14 → v15 の変更点（2026-09-22 スレ44）：
//   ★全8,980駅の「この駅はどんな街？」ページ： /station/東京都/東陽町
//     街力の内訳（店の実数つき）・順位（全国/県/路線/利用者/古さ）・名所・
//     近くの駅との比較（最大8）・同名駅・地図・この駅で進むバッジ・ストアへの入口
//   ★/sitemap.xml（全駅のURL）
//   ★station_yomi.json（ふりがな・8,916駅）をリポジトリに同梱すると読みが出る
//   ★ここで何が起きても /api/* には影響しない（try/catch で閉じる）
// ───────────────────────────────────────────────────────────────
// v13 → v14 の変更点（2026-09-22 スレ44）：
//   ★駅コメント（station_text.json）をサーバから配れるようにした。
//     ・リポジトリの一番上に station_text.json を置くと、起動時に読み込む
//     ・GET /api/station-text …… そのファイルをそのまま返す（gzip で約1/3）
//     ・/api/version に textVersion（ファイルの version 欄）を足す
//   ★アプリ（1.9.1 以降）は textVersion が手元より新しいときだけ取りに来る。
//     ＝コメントの直しは、GitHub に station_text.json を上げるだけで審査なしで届く。
//   ★ファイルが無い・壊れている → 何も配らない（アプリは同梱のまま）。
//     古いアプリ（1.9.0 以前）は textVersion を読まないので影響なし。
// ───────────────────────────────────────────────────────────────
// v12 → v13 の変更点（2026-09-22 スレ44）：
//   ★latestVersion / latestNote を、App Store から自動で取るようにした。
//     1時間に1回、Apple の公開窓口（iTunes Lookup）に今のストアの版を聞く。
//       https://itunes.apple.com/lookup?id=6804345019&country=jp
//     ・latestVersion ← ストアの版（例 1.10.0）
//     ・latestNote    ← ストアの「新機能」（リリースノート）の最初の一文
//     ★ともきはストアで公開するだけ。Railway は触らない。
//     ★Android はストアの版を別に取れないので、App Store の版を両OSに使う。
//       （ともき談：同時に出すと Android の方が必ず先に公開される＝問題なし）
//   ★手入力が優先：Railway の LATEST_VERSION が入っていれば、そちらを使う。
//     LATEST_NOTE が入っていれば、お知らせの文もそちらを使う。
//   ★非常口：Railway に STORE_CHECK=off を入れると自動確認を止める。
//   ★ストアの窓口が失敗しても、前回うまく取れた値を使い続ける（空にしない）。
// ───────────────────────────────────────────────────────────────
// v11 → v12 の変更点（2026-09-20 スレ44）：
//   ★1行目の版数が v10 のまま止まっていた（中身は v11 の恒久対策入り）。
//     今回から v12 と書く。
//   ★/api/version に次の4項目を足した。★値は Railway の環境変数から読む。
//     GitHub を触らずに、Railway の画面で値を書き換えるだけで切り替えられる。
//       LATEST_VERSION    → latestVersion   ストアで公開中の最新版（例 1.9.0）
//                           ★ストアに新版が並んでから入れる
//       LATEST_NOTE       → latestNote      更新のお知らせの1行（任意）
//       TILE_URL          → tileUrl         地図タイルの差し替え先（普段は空）
//       TILE_ATTRIBUTION  → tileAttribution 差し替え先の出典（普段は空）
//     ★環境変数が空・未設定なら、その項目は応答に入れない
//       （＝アプリは既定のまま：お知らせなし／OpenStreetMap）。
//     ★アプリ側の対応は 1.8.0 以上。1.7.1 以下は4項目を読まない。
// ═══════════════════════════════════════════════════════════════
// v9 → v10 の変更点（2026-06-05 総合レビュー対応）：
//   🔴-1: /api/test を本番から削除（レート制限・認証なしでDuckDB→S3クエリ発生
//         する穴。コスト爆発リスク）
//   🟡-1: helmet によるセキュリティヘッダー（HSTS / X-Content-Type-Options /
//         X-Frame-Options / Referrer-Policy）を導入。CSPは現状unsafe-inline
//         必要のため無効化（将来Step 3で詰める）
//   🟡-4: /api/score の動的計算経路に座標範囲チェック追加（日本国内範囲外を
//         400で弾く。攻撃座標でのS3クエリを抑制）
//   🟡-5: express.json() に limit:'10kb' 設定（POSTのbody肥大化攻撃を抑制）
//   🟡-6: /api/version にレート制限（generalLimiter）追加
//   🟡-8: STATIONS_BY_ID Map化（/api/score キャッシュ参照を O(N²)→O(N) に）
//   🟡-9,10: uncaughtException / rebuild失敗を Discord webhook で通知
//         （DISCORD_WEBHOOK_URL 環境変数。未設定でも安全に動作）
//
// 既存機能（v9から維持）：
//   - 起動時に旧キャッシュ即読込（stale-while-revalidate）
//   - バックグラウンドで全駅×3半径をプリ計算
//   - エンドポイント /api/all-scores（一括取得）、/api/score（個別後方互換）
//   - HTTPキャッシュヘッダで30日キャッシュ → 5分に短縮済（v9）
//   - 四半期更新判定（前回計算から90日以上で再計算）
//   - 管理用 /api/admin/rebuild、/api/status、/api/admin/diff
// ═══════════════════════════════════════════════════════════════

const express = require('express');
const compression = require('compression');
const cors    = require('cors');
const rateLimit = require('express-rate-limit');  // ★Step 1-②: APIレート制限
const helmet  = require('helmet');                // ★v10: セキュリティヘッダー（🟡-1）
const path    = require('path');
const fs      = require('fs');
const duckdb  = require('duckdb');
const jose    = require('jose');

// ═══════════════════════════════════════════════════════════════
// Firebase ID Token 軽量検証（管理者ダッシュボード認証用）
// jose で Google の公開鍵を取得して JWT 検証
// ═══════════════════════════════════════════════════════════════
// ★Step 1-④: ADMIN_UIDSを環境変数化（GitHubソース露出リスク回避）
//   旧: ハードコード → リポジトリ公開時にUIDが世界に露出
//   新: Railway環境変数 ADMIN_UIDS から読込（カンマ区切りで複数可）
//   フォールバック: 環境変数未設定時のみ既存UIDで動作（移行期間中の事故防止）
const ADMIN_UIDS = (process.env.ADMIN_UIDS || 'JpHzl9PQf1MNHwXovfvDhKHU57z1')
  .split(',').map(s => s.trim()).filter(Boolean);
const FIREBASE_PROJECT_ID = 'machi-megu-project';

// Google のJWKエンドポイント（Firebaseが使う公開鍵）
const FIREBASE_JWKS = jose.createRemoteJWKSet(
  new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'),
  {
    timeoutDuration: 5000,
    cacheMaxAge: 60 * 60 * 1000  // 1時間キャッシュ
  }
);

async function verifyFirebaseIdToken(token) {
  // Firebase ID TokenはJWT形式、joseで検証
  // ★Step 1-③: clockToleranceを24時間→5分に短縮（業界標準）
  //   旧: 24時間 → トークン漏洩時に最大24時間悪用可能 = セキュリティリスク大
  //   新: 5分 → 漏洩時の悪用ウィンドウを288分の1に短縮
  //   ※クライアント側（admin.html）で50分ごとに getIdToken(true) で自動更新する設計と組み合わせ
  const { payload } = await jose.jwtVerify(token, FIREBASE_JWKS, {
    issuer: `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`,
    audience: FIREBASE_PROJECT_ID,
    clockTolerance: '5 minutes'
  });
  // payload.sub または payload.user_id が UID
  return {
    uid: payload.sub || payload.user_id,
    email: payload.email || '',
    emailVerified: payload.email_verified || false,
    name: payload.name || ''
  };
}

// 認証ミドルウェア
async function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!token) {
    return res.status(401).json({error: 'No token'});
  }
  try {
    const decoded = await verifyFirebaseIdToken(token);
    if (!ADMIN_UIDS.includes(decoded.uid)) {
      console.warn(`[admin] 不正アクセス試行: uid=${decoded.uid}`);
      return res.status(403).json({error: '管理者権限がありません'});
    }
    req.adminUid = decoded.uid;
    req.adminEmail = decoded.email;
    next();
  } catch(e) {
    console.warn('[admin] トークン検証失敗:', e.message);
    return res.status(401).json({error: 'Invalid token: ' + e.message});
  }
}

console.log('[起動] 管理者認証: jose方式 (軽量版)');
console.log('[起動] Admin UIDs:', ADMIN_UIDS);

const app = express();

// ═══════════════════════════════════════════════════════════════
// ★2026-07-05: Railwayはプロキシ経由でリクエストが届くため、1段だけ信用する
// これがないとexpress-rate-limitがX-Forwarded-Forヘッダを不正とみなし
// ERR_ERL_UNEXPECTED_X_FORWARDED_FORでリクエストが落ちる
// （値を1にするのは重要：trueにすると偽装IPでレート制限を回避されうる）
// ═══════════════════════════════════════════════════════════════
app.set('trust proxy', 1);

// ═══════════════════════════════════════════════════════════════
// gzip圧縮（すべてのレスポンスを自動圧縮）
// HTMLサイズを約70%削減（1MB→300KB）
// ═══════════════════════════════════════════════════════════════
// ★v39：アプリで開くための証明ファイル（www 転送より前に置く）
const ASSET_LINKS = [{
  relation: ['delegate_permission/common.handle_all_urls'],
  target: {
    namespace: 'android_app',
    package_name: 'com.machimegu.app',
    sha256_cert_fingerprints: [
      '72:2E:FF:EF:43:04:45:5C:04:DB:A3:21:AA:74:19:C3:9B:9B:0B:DF:F1:6C:7F:5A:23:24:66:B2:F8:A7:16:26', // Play アプリ署名鍵
      '5E:35:A3:B6:64:7D:FE:E8:E2:76:30:C5:5D:1C:DC:CB:0A:1A:27:FD:EC:F7:DC:E4:CE:11:30:E2:A0:18:10:97', // アップロード鍵
    ],
  },
}];
const AASA = { applinks: { details: [{ appIDs: ['9R9AH357S3.com.machimegu.app'], components: [{ '/': '/station/*', comment: '駅ページ' }] }] } };
// ★v46（SEO）：末尾に「/」が付いたアドレスは「/」なしへ301（同じページが2つあると見られないように）
// ★v75：ページを「覚えて使い回す」をやめた（毎回たしかめる）。それより前に覚えられた古い画面は、
//   Safari に1回だけ捨ててもらう（12/28 まで。あとは消してよい）
app.use((req, res, next) => {
  const ua = req.headers['user-agent'] || '';
  if (req.method === 'GET' && Date.now() < Date.parse('2026-12-28T00:00:00+09:00') && /text\/html/.test(req.headers.accept || '')
    && /Version\/\d+.*Safari/.test(ua) && !/Chrome|CriOS|bot/i.test(ua) && !/mm_v75=1/.test(req.headers.cookie || '')) {
    res.set('Clear-Site-Data', '"cache"'); res.append('Set-Cookie', 'mm_v75=1; Path=/; Max-Age=604800; SameSite=Lax; Secure');
  }
  next();
});
app.use((req, res, next) => {
  if (req.method === 'GET' && req.path.length > 1 && req.path.endsWith('/') && !req.path.startsWith('/.well-known') && !req.path.startsWith('/api/')) {
    const q = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
    return res.redirect(301, req.path.replace(/\/+$/, '') + q);
  }
  // ★v46：駅・路線・市区町村・県・特集のページは、ブラウザに10分覚えておいてもらう（表示を速く）
  if (req.method === 'GET' && /^\/(station|line|area|pref|feature)(\/|$)/.test(req.path)) res.set('Cache-Control', 'public, max-age=600');
  next();
});
app.get('/.well-known/assetlinks.json', (req, res) => { res.set('Content-Type', 'application/json'); res.set('Cache-Control', 'public, max-age=3600'); res.send(JSON.stringify(ASSET_LINKS)); });
app.get(['/.well-known/apple-app-site-association', '/apple-app-site-association'], (req, res) => { res.set('Content-Type', 'application/json'); res.set('Cache-Control', 'public, max-age=3600'); res.send(JSON.stringify(AASA)); });

// ★v30：www付きは www無しへ（同じ中身を2つの住所で見せない・503を出さない）
app.use((req, res, next) => {
  const h = String(req.headers.host || '').toLowerCase();
  if (h.startsWith('www.')) return res.redirect(301, `https://${h.slice(4)}${req.originalUrl}`);
  next();
});

app.use(compression({
  level: 6,           // 圧縮レベル（1=速度優先, 9=サイズ優先, 6=デフォルト・バランス型）
  threshold: 1024,    // 1KB未満は圧縮しない（オーバーヘッド回避）
}));

// ★v10 🟡-1: セキュリティヘッダー（helmet）
//   HSTS: HTTPS強制（1年）。Cloudflareでも有効化済だが、Origin側でも明示。
//   X-Content-Type-Options: nosniff（MIME sniffing攻撃防止）
//   X-Frame-Options: SAMEORIGIN（clickjacking防止）
//   Referrer-Policy: strict-origin-when-cross-origin（リファラ漏洩抑制）
//   CSP: 現状インラインscript/styleが大量にあるため無効化。将来Step 3で詰める。
//        index.html側で meta CSP を入れる場合も同様に nonce 等の対応が要る。
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,  // Firebase/Google CDN との互換性
  crossOriginOpenerPolicy: false,    // signInWithPopup の Google ログインウィンドウ互換
  hsts: { maxAge: 31536000, includeSubDomains: true, preload: false },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
}));

// ★Step 1-①: CORS制限（本番ドメインと開発用localhostのみ許可）
//   旧: app.use(cors()) → 誰でもAPIを叩ける = DDoS/コスト爆発リスク
//   新: 明示的なoriginリストで制限
app.use(cors({
  origin: [
    'https://machimegu.com',
    'https://www.machimegu.com',
    'http://localhost:3001',
    'http://localhost:3000'
  ],
  credentials: true
}));

// ★Step 1-②: APIレート制限（DDoS・コスト爆発対策）
//   一般API: 1分100回まで（通常利用では十分余裕、攻撃時はブロック）
//   一括取得: 1分30回まで（重い処理なので厳しめ）
//   管理API: 1分5回まで（rebuild等の重要操作）
// ★v71：1人ずつ数えるための番号。無いとき（手元で動かすときなど）だけ req.ip
const clientKey = (req) => String(req.headers['x-real-ip'] || req.ip || 'unknown');
const tooMany = (req, res, next, o) => { res.set('Cache-Control', 'no-store'); res.status(o.statusCode).json(o.message); };
const pageLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 600,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: clientKey,
  handler: tooMany,
  message: { error: 'リクエストが多すぎます。少し待ってからもう一度お試しください。' }
});
const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: clientKey,
  handler: tooMany,
  message: { error: 'リクエストが多すぎます。少し待ってからもう一度お試しください。' }
});
const heavyLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: clientKey,
  handler: tooMany,
  message: { error: 'リクエストが多すぎます。少し待ってからもう一度お試しください。' }
});
const adminLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: clientKey,
  handler: tooMany,
  message: { error: '管理APIのレート制限に達しました' }
});
// 適用：一般APIは100/分、重いAPIは30/分、管理APIは5/分
app.use('/api/score', generalLimiter);
app.use('/api/all-scores', heavyLimiter);
app.use('/api/admin', adminLimiter);
// ★v10 🟡-6: /api/version はクライアントが定期ポーリングする想定。
//   no-storeでCDNキャッシュ効かないため、Origin側で攻撃を弾く必要あり。
app.use('/api/version', generalLimiter);
// ★v14：駅コメントの配信（1.5MB。重いAPIと同じ制限）
app.use('/api/station-text', heavyLimiter);
// ★v10 🟡-5: body size limit（POSTエンドポイントはbody不要 or 極小JSONのみ）
app.use(express.json({ limit: '10kb' }));

// 静的ファイルにキャッシュヘッダ
// ★v16：「/」はアプリの紹介ページ（下の app.get('/')）。★v90：旧Web版アプリ（/index.html）は削除。古いリンクはトップへ
app.get('/index.html', (req, res) => res.redirect(301, '/'));
app.use(express.static(path.join(__dirname, 'public'), {
  index: false,
  maxAge: '7d',  // 静的アセットは7日キャッシュ
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');  // HTMLは常に最新
    }
    // ★Step 2前哨: service-worker.jsは絶対にキャッシュしない（Service Worker鉄則）
    //   ブラウザがSWを7日キャッシュすると、サーバ側でSW更新しても反映されず、
    //   「新しいデータがあります→更新中…のまま」のループバグが発生する。
    if (filePath.endsWith('service-worker.js')) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    }
  }
}));

// ═══ 設定 ═══
const RADII = [500, 800, 1200];
const QUARTER_MS = 90 * 24 * 60 * 60 * 1000;  // 四半期 = 90日
// ★ Railway Hobbyプラン（8GB RAM）対応：並列度3で1時間で完走
// メモリ不足によるOOM killのリスクなし
// （Trialプラン時代はCONCURRENCY=1にしていたが、Hobbyで余裕あり）
const CONCURRENCY = 3;  // 同時計算数

// ═══ ファイルパス ═══
// CACHE_DIR 環境変数があればそちらに保存（Railway Volume mount用）
// なければ __dirname に保存（ローカル開発用）
const CACHE_DIR = process.env.CACHE_DIR || __dirname;

// CACHE_DIR が存在しなければ作成（初回マウント時用）
try {
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    console.log('CACHE_DIR を作成:', CACHE_DIR);
  } else {
    console.log('CACHE_DIR 使用:', CACHE_DIR);
  }
} catch(e) {
  console.error('CACHE_DIR 作成失敗:', e.message, '→ __dirname にフォールバック');
}

const STATIONS_FILE = path.join(__dirname, 'stations.json');  // 読取専用、デプロイ時に同梱
const SCORES_CACHE_FILE = path.join(CACHE_DIR, 'scores_cache.json');
const SCORES_CACHE_TMP = path.join(CACHE_DIR, 'scores_cache.tmp.json');
const SCORES_CACHE_PREV_FILE = path.join(CACHE_DIR, 'scores_cache_previous.json');  // 前期版（差分用）

// ═══ 駅マスタ読込 ═══
let STATIONS = [];
// ★v10 🟡-8: id → station の O(1) 引きMap。/api/score のキャッシュ参照を O(N²) → O(N) に。
const STATIONS_BY_ID = new Map();
try {
  STATIONS = JSON.parse(fs.readFileSync(STATIONS_FILE, 'utf8'));
  STATIONS.forEach(s => STATIONS_BY_ID.set(s.id, s));
  console.log(`駅マスタ読込: ${STATIONS.length}駅 (Map化: ${STATIONS_BY_ID.size}件)`);
} catch(e) {
  console.error('stations.json読込失敗:', e.message);
  console.error('→ stations.jsonをルート直下に配置してください');
}

// ═══ メインキャッシュ ═══
// scoresCache 構造:
// {
//   version: '2026-Q2',
//   builtAt: 1715000000000,
//   stations: {
//     '新宿_東京都': {
//       r500:  { score: 850, details: {...}, rank: 'S' },
//       r800:  { score: 920, details: {...}, rank: 'S' },
//       r1200: { score: 970, details: {...}, rank: 'S' }
//     },
//     ...
//   }
// }
let scoresCache = { version: '', builtAt: 0, stations: {} };

// GitHubルートに同梱する seed キャッシュ（dev環境フォールバック用）
// 本番の scores_cache.json を /api/admin/download-cache でDLし、
// scores_cache_seed.json としてリポジトリ直下に配置すると、
// CACHE_DIR にキャッシュが無い環境（dev の /tmp/cache 等）でも
// Overture を再計算せずにこの seed から街力を表示できる。
const SCORES_SEED_FILE = path.join(__dirname, 'scores_cache_seed.json');

function loadScoresCache() {
  // ① まず CACHE_DIR の正規キャッシュを読む（本番ボリューム /data 等）
  try {
    if (fs.existsSync(SCORES_CACHE_FILE)) {
      scoresCache = JSON.parse(fs.readFileSync(SCORES_CACHE_FILE, 'utf8'));
      const cnt = Object.keys(scoresCache.stations || {}).length;
      console.log(`スコアキャッシュ読込: v${scoresCache.version}, ${cnt}駅, builtAt=${new Date(scoresCache.builtAt).toLocaleString('ja-JP')}`);
      if (cnt > 0) return;  // 正規キャッシュが有効なら seed は不要
    }
  } catch(e) {
    console.warn('スコアキャッシュ読込失敗:', e.message);
    scoresCache = { version: '', builtAt: 0, stations: {} };
  }

  // ② 正規キャッシュが無い/空の場合のみ、GitHub同梱の seed を読む（dev用フォールバック）
  // ★v11 恒久対策①: seed は ALLOW_SEED_CACHE=1 の環境（dev）でのみ使用。
  //   本番で正規キャッシュの読込が一時的に失敗した場合に、古い seed が
  //   正規キャッシュを乗っ取り「駅数不足の新データ」として配信される事故
  //   （2026-07-06 のスコア0事故の最有力ルート）を根本遮断する。
  //   本番はキャッシュ無し→自動フル再計算に任せる（配信ガード②が旧表示を守る）。
  if (process.env.ALLOW_SEED_CACHE !== '1') {
    console.log('[seed] ALLOW_SEED_CACHE≠1（本番想定）→ seed フォールバックはスキップ');
    return;
  }
  try {
    if (fs.existsSync(SCORES_SEED_FILE)) {
      const seed = JSON.parse(fs.readFileSync(SCORES_SEED_FILE, 'utf8'));
      const seedCnt = Object.keys(seed.stations || {}).length;
      if (seedCnt > 0) {
        scoresCache = seed;
        console.log(`[seed] 正規キャッシュ無し → 同梱 seed を使用: v${seed.version}, ${seedCnt}駅`);
        // seed を CACHE_DIR にも保存して以降は正規キャッシュ扱いにする（次回起動を高速化）
        try {
          saveScoresCache(seed);
          console.log('[seed] CACHE_DIR に seed を複製保存しました');
        } catch(_) {}
      }
    }
  } catch(e) {
    console.warn('[seed] seed 読込失敗:', e.message);
  }
}

// ★v11 恒久対策②: キャッシュ完全性チェック
//   「駅マスタの95%以上をカバーし、builtAt が入っている」ものだけを完全とみなす。
//   不完全なキャッシュは (a)正規ファイルに保存しない (b)クライアントに新データとして配信しない。
//   これにより、ビルド途中クラッシュ・ファイル破損・古いseed等、
//   どのルートで不完全データが生まれても本番配信には到達できない。
const CACHE_COMPLETE_RATIO = 0.95;
function isCacheComplete(cache) {
  if (!cache || !cache.builtAt || cache.builtAt <= 0) return false;
  const cnt = Object.keys(cache.stations || {}).length;
  if (STATIONS.length === 0) return cnt > 0;  // マスタ未読込時は駅数のみで判定
  return cnt >= Math.floor(STATIONS.length * CACHE_COMPLETE_RATIO);
}

function saveScoresCache(data) {
  // ★v11 恒久対策②-a: 保存ガード。不完全なデータは正規キャッシュに書き込まない。
  //   （.partial は別ファイルなので従来どおり途中保存できる）
  if (!isCacheComplete(data)) {
    const cnt = Object.keys((data && data.stations) || {}).length;
    console.error(`[saveScoresCache] 保存拒否: 不完全キャッシュ（${cnt}/${STATIONS.length}駅, builtAt=${data && data.builtAt}）`);
    notifyOps('saveScoresCache 保存拒否（不完全キャッシュ）', `${cnt}/${STATIONS.length}駅`);
    try {
      fs.writeFileSync(SCORES_CACHE_FILE + '.rejected.json', JSON.stringify(data));
    } catch(_) {}
    return false;
  }
  // atomic write: tmpに書いてrename
  try {
    fs.writeFileSync(SCORES_CACHE_TMP, JSON.stringify(data));
    fs.renameSync(SCORES_CACHE_TMP, SCORES_CACHE_FILE);
    return true;
  } catch(e) {
    console.error('スコアキャッシュ保存失敗:', e.message);
    return false;
  }
}

// ═══ DuckDB ═══
const db = new duckdb.Database(':memory:');
function initDB() {
  return new Promise((resolve, reject) => {
    const con = db.connect();
    con.exec("INSTALL httpfs; LOAD httpfs; SET s3_region='us-west-2';", err => {
      con.close();
      if (err) reject(err); else resolve();
    });
  });
}

// ★v11 恒久対策④: Overture リリースの自動追従
//   Overture は公開データを最大60日（月次2リリース分）しか保持せず、
//   古いリリースは S3 から自動削除される（2026-07-06 の全クエリ空振り事故の原因）。
//   対策: 公式 STAC カタログ（常に最新リリースを指す）から起動時と rebuild 直前に
//   最新リリース名を取得し、S3 パスを動的に組み立てる。
//   取得失敗時は DEFAULT_OVERTURE_RELEASE にフォールバック（オフラインでも起動可能）。
const DEFAULT_OVERTURE_RELEASE = '2026-06-17.0';  // フォールバック用（手動更新は原則不要になった）
let OVERTURE_RELEASE = DEFAULT_OVERTURE_RELEASE;
function s3PlacesPath() {
  return `s3://overturemaps-us-west-2/release/${OVERTURE_RELEASE}/theme=places/type=place/*`;
}

async function resolveLatestOvertureRelease() {
  try {
    const res = await fetch('https://stac.overturemaps.org/catalog.json', { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const cat = await res.json();
    // カタログの latest フィールド（例: "2026-06-17.0" または "2026-06-17.0/"）
    let latest = cat && (cat.latest || (cat.properties && cat.properties.latest));
    if (typeof latest === 'string' && /^\d{4}-\d{2}-\d{2}\.\d+\/?$/.test(latest.trim())) {
      latest = latest.trim().replace(/\/$/, '');
      if (latest !== OVERTURE_RELEASE) {
        console.log(`[overture] リリース更新検出: ${OVERTURE_RELEASE} → ${latest}`);
        OVERTURE_RELEASE = latest;
      } else {
        console.log(`[overture] 最新リリース確認: ${OVERTURE_RELEASE}（変更なし）`);
      }
      return true;
    }
    console.warn('[overture] STACカタログの形式が想定外、フォールバック値を使用:', String(latest).slice(0, 50));
    return false;
  } catch(e) {
    console.warn('[overture] STACカタログ取得失敗、フォールバック値を使用:', e.message);
    return false;
  }
}

// ═══ カテゴリマッピング v2（basic_category ベース）═══
// Overture の basic_category（255語）を4軸へ割り当て。
// 旧版は categories.primary の47語を見ており、japanese_restaurant 等を
// 取りこぼして全国のPOIの71〜81%が未集計だった。
const AXIS_MAP = {
  // ── 飲食 ──
  alcoholic_beverage_venue:'飲食', bar:'飲食', cafe:'飲食', casual_eatery:'飲食',
  coffee_shop:'飲食', fast_food_restaurant:'飲食', food_court:'飲食', food_service:'飲食',
  food_truck_stand:'飲食', lounge:'飲食', non_alcoholic_beverage_venue:'飲食', restaurant:'飲食',
  smoothie_juice_bar:'飲食',
  // ── 商業 ──
  amusement_park:'商業', animal_and_pet_store:'商業', aquarium:'商業', arcade:'商業',
  art_gallery:'商業', arts_crafts_and_hobby_store:'商業', bed_and_breakfast:'商業', books_music_and_video_store:'商業',
  brewery:'商業', casino:'商業', comedy_club:'商業', cultural_center:'商業',
  dance_club:'商業', department_store:'商業', discount_store:'商業', distillery:'商業',
  electronics_store:'商業', event_venue:'商業', farmers_market:'商業', fashion_and_apparel_store:'商業',
  flowers_and_gifts_store:'商業', gaming_venue:'商業', hardware_home_and_garden_store:'商業', hotel:'商業',
  inn:'商業', lodging:'商業', market:'商業', movie_theater:'商業',
  museum:'商業', music_venue:'商業', musical_instrument_and_pro_audio_store:'商業', office_supply_store:'商業',
  performing_arts_venue:'商業', personal_care_and_beauty_store:'商業', planetarium:'商業', resort:'商業',
  science_attraction:'商業', second_hand_store:'商業', shopping_mall:'商業', specialty_store:'商業',
  sporting_goods_store:'商業', stadium_arena:'商業', superstore:'商業', theatre_venue:'商業',
  toys_and_games_store:'商業', warehouse_club_store:'商業', winery:'商業', zoo:'商業',
  // ── 生活 ──
  atm:'生活', bank_or_credit_union:'生活', convenience_store:'生活', food_and_beverage_store:'生活',
  gas_station:'生活', laundry_service:'生活', personal_or_beauty_service:'生活', pharmacy_and_drug_store:'生活',
  shipping_or_delivery_service:'生活',
  // ── 医療 ──
  behavioral_or_mental_health_clinic:'医療', complementary_and_alternative_medicine:'医療', dental_clinic:'医療', diagnostics_imaging_or_lab_service:'医療',
  emergency_department:'医療', emergency_or_urgent_care_facility:'医療', hospital:'医療', medical_service:'医療',
  outpatient_care_facility:'医療', pediatric_clinic:'医療', physical_medicine_and_rehabilitation:'医療', primary_care_or_general_clinic:'医療',
  reproductive_perinatal_and_womens_care:'医療', senior_living_facility:'医療', specialized_health_care:'医療', specialized_medical_facility:'医療',
  specialty_hospital:'医療', surgery:'医療', urgent_care_center:'医療', vision_or_eye_care_clinic:'医療',
  walk_in_clinic:'医療',
};
const AXES    = ['飲食','商業','生活','医療'];
const MAX_PTS = {'飲食':350, '商業':350, '生活':150, '医療':100};
const BONUS_MAX_PTS = 50;
const BONUS_RADIUS_M = 800;

// ═══ ★マッピング指紋（新旧の集計が混ざる事故を構造的に防ぐ）═══
//   .partial から再開する仕組みは便利だが、AXIS_MAP を変更した直後に
//   古い .partial が残っていると「旧マッピングで数えた駅」と
//   「新マッピングで数えた駅」が1つのキャッシュに同居してしまう。
//   AXIS_MAP の内容から指紋を作り、.partial に埋め込む。
//   指紋が一致しない .partial は再開に使わず破棄する。
//   （人間が削除を忘れても事故が起きない構造にする）
const AXIS_MAP_SIGNATURE = (() => {
  const src = Object.keys(AXIS_MAP).sort().map(k => k + '=' + AXIS_MAP[k]).join('|');
  let h = 5381;
  for (let i = 0; i < src.length; i++) h = ((h * 33) ^ src.charCodeAt(i)) >>> 0;
  return 'bc-' + Object.keys(AXIS_MAP).length + '-' + h.toString(36);
})();
console.log('[overture] AXIS_MAP署名:', AXIS_MAP_SIGNATURE, `(${Object.keys(AXIS_MAP).length}語 / basic_category)`);

// ═══ ボーナス対象施設マスター（手動キュレーション、332件）═══
// 配点：大学(本部)15、サテライト5、大学病院15、大規模病院8、
//      大規模公園10/中規模5、著名寺社10/地域有力5、ミュージアム5-8、ランドマーク5-10
// 商業施設は除外（既存4軸でカウント済み）
// 別ファイル bonus_facilities_data.js から読み込み
const { BONUS_FACILITIES, CAT_LABEL } = require('./bonus_facilities_data.js');

// ═══ globalMax（プリ計算で動的決定） ═══
// 各半径ごとに、全駅で最大の生カウントをmax基準とする
let globalMaxByRadius = {
  '500':  {'飲食':1200, '商業':280, '生活':380, '医療':140},
  '800':  {'飲食':2459, '商業':500, '生活':600, '医療':200},
  '1200': {'飲食':3500, '商業':720, '生活':850, '医療':280}
};

// ═══ 距離計算（Haversine、ボーナス用） ═══
function distM(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const rad1 = lat1 * Math.PI / 180;
  const rad2 = lat2 * Math.PI / 180;
  const dlat = (lat2 - lat1) * Math.PI / 180;
  const dlng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dlat/2) ** 2 + Math.cos(rad1) * Math.cos(rad2) * Math.sin(dlng/2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

// ═══ ボーナス計算（駅座標 → ボーナス点 + 内訳） ═══
// 戻り値: { pts: number(0-100), capped: bool, items: [{cat, name, pts, dist}] }
function calcBonus(stLat, stLng) {
  const items = [];
  let raw = 0;
  for (const [cat, list] of Object.entries(BONUS_FACILITIES)) {
    for (const f of list) {
      const d = distM(stLat, stLng, f.lat, f.lng);
      if (d <= BONUS_RADIUS_M) {
        items.push({ cat, name: f.name, pts: f.pts, dist: Math.round(d) });
        raw += f.pts;
      }
    }
  }
  // 点数降順、同点は距離昇順
  items.sort((a, b) => (b.pts - a.pts) || (a.dist - b.dist));
  const capped = raw > BONUS_MAX_PTS;
  return {
    pts: Math.min(BONUS_MAX_PTS, raw),
    raw: raw,
    capped: capped,
    items: items
  };
}

// ランク判定
function calcRank(score) {
  if (score >= 800) return 'S';
  if (score >= 600) return 'A';
  if (score >= 400) return 'B';
  if (score >= 200) return 'C';
  return 'D';
}

// 対数スケールスコア
function logScore(count, maxCount, maxPts) {
  if (count <= 0 || maxCount <= 0) return 0;
  const ratio = Math.log(1 + count) / Math.log(1 + maxCount);
  return Math.min(maxPts, Math.round(ratio * maxPts));
}

// 街力スコア計算（4軸＋ボーナス＝1000点満点）
// bonusObj は { pts, items, raw, capped } 形式（calcBonus()の戻り値）
function calcScore(counts, radius, bonusObj) {
  const gMax = globalMaxByRadius[String(radius)] || globalMaxByRadius['800'];
  const details = {};
  let total = 0;
  AXES.forEach(axis => {
    const pts = logScore(counts[axis], gMax[axis], MAX_PTS[axis]);
    details[axis] = { count: counts[axis], pts, max: MAX_PTS[axis] };
    total += pts;
  });
  // ボーナス軸を追加
  const bonusPts = (bonusObj && typeof bonusObj.pts === 'number') ? bonusObj.pts : 0;
  details['ボーナス'] = {
    count: (bonusObj && bonusObj.items) ? bonusObj.items.length : 0,
    pts: bonusPts,
    max: BONUS_MAX_PTS,
    raw: (bonusObj && bonusObj.raw) || 0,
    capped: !!(bonusObj && bonusObj.capped),
    items: (bonusObj && bonusObj.items) || []
  };
  total += bonusPts;
  const score = Math.min(1000, total);
  return { score, details, rank: calcRank(score) };
}

// ═══ 生カウント取得（DuckDBクエリ） ═══
// ★v62：細かい種類（taxonomy.primary）も一緒に数え、「お店の種類の内訳」（円グラフ）を作れるようにした。
//   4軸の数え方（basic_category → AXIS_MAP）は今までとまったく同じ。点数は変わらない。
function getRawCounts(lat, lng, radius) {
  return getRawCountsDetailed(lat, lng, radius).then((x) => x.counts);
}
function getRawCountsDetailed(lat, lng, radius) {
  return new Promise((resolve, reject) => {
    const con = db.connect();
    const deg    = radius / 111000;
    const degLng = deg / Math.cos(lat * Math.PI / 180);
    const sql = `
      SELECT basic_category AS cat, taxonomy.primary AS prim, COUNT(*) AS cnt
      FROM read_parquet('${s3PlacesPath()}', hive_partitioning=false)
      WHERE bbox.xmin >= ${lng - degLng}
        AND bbox.xmax <= ${lng + degLng}
        AND bbox.ymin >= ${lat - deg}
        AND bbox.ymax <= ${lat + deg}
        AND basic_category IS NOT NULL
      GROUP BY basic_category, taxonomy.primary
    `;
    con.all(sql, (err, rows) => {
      con.close();
      if (err) return reject(err);
      const counts = {'飲食':0, '商業':0, '生活':0, '医療':0};
      const sub = {};
      (rows||[]).forEach(row => {
        const axis = AXIS_MAP[row.cat||''];
        if (!axis) return;
        const n = parseInt(row.cnt) || 0;
        counts[axis] += n;
        const g = subGroupOf(axis, row.cat || '', row.prim || '');
        sub[g] = (sub[g] || 0) + n;
      });
      resolve({ counts, sub });
    });
  });
}

// ═══ ★v62：お店の種類の内訳（円グラフ）のまとめ方 ═══
//   キャッシュには短い記号で持つ（全駅×3半径ぶんなので軽くするため）。表示名は SUB_GROUPS。
const SUB_GROUPS = {
  // 飲食
  wa: ['飲食', '和食'], su: ['飲食', '寿司・海鮮'], ra: ['飲食', 'ラーメン'], iz: ['飲食', '居酒屋・バー'],
  ca: ['飲食', 'カフェ・喫茶'], ya: ['飲食', '焼肉・ステーキ'], ch: ['飲食', '中華'], yo: ['飲食', '洋食・イタリアン'],
  as: ['飲食', 'エスニック'], sw: ['飲食', 'パン・スイーツ'], ff: ['飲食', 'ファストフード'], ef: ['飲食', 'そのほか'],
  // 生活
  cv: ['生活', 'コンビニ'], bk: ['生活', '銀行・ATM'], dr: ['生活', 'ドラッグストア'], sp: ['生活', 'スーパー・食料品'],
  hs: ['生活', '美容室・理容室'], bt: ['生活', 'エステ・ネイル'], po: ['生活', '郵便・宅配'], ln: ['生活', 'クリーニング'],
  gs: ['生活', 'ガソリンスタンド'], ls: ['生活', 'そのほか'],
  // 医療
  ho: ['医療', '病院'], de: ['医療', '歯科'], cl: ['医療', '内科・クリニック'], sc: ['医療', '専門の診療科'],
  ey: ['医療', '眼科'], kn: ['医療', '鍼灸・整体'], kg: ['医療', '介護施設'], mo: ['医療', 'そのほか'],
  // 商業
  fa: ['商業', '服・ファッション'], ht: ['商業', 'ホテル・宿'], lv: ['商業', 'ライブ・カラオケ'], mu: ['商業', '美術館・博物館'],
  th: ['商業', '劇場・映画館'], gm: ['商業', 'ゲーム・娯楽'], dp: ['商業', '百貨店・モール'], el: ['商業', '家電・携帯'],
  hm: ['商業', '家具・日用品'], bo: ['商業', '本・CD'], sg: ['商業', 'スポーツ・アウトドア'], cs: ['商業', '化粧品・美容用品'],
  hb: ['商業', '趣味・雑貨'], fl: ['商業', '花・ギフト'], ub: ['商業', 'リサイクル・古着'], pt: ['商業', 'ペット用品'],
  mk: ['商業', '市場・酒蔵'], co: ['商業', 'そのほか'],
};
const SUB_BY_BASIC = {
  bar: 'iz', alcoholic_beverage_venue: 'iz', lounge: 'iz',
  cafe: 'ca', coffee_shop: 'ca', non_alcoholic_beverage_venue: 'ca', smoothie_juice_bar: 'ca',
  fast_food_restaurant: 'ff', food_court: 'ff', food_truck_stand: 'ff', food_service: 'ef',
  convenience_store: 'cv', atm: 'bk', bank_or_credit_union: 'bk', pharmacy_and_drug_store: 'dr', food_and_beverage_store: 'sp',
  gas_station: 'gs', laundry_service: 'ln', shipping_or_delivery_service: 'po',
  hospital: 'ho', specialty_hospital: 'ho', emergency_department: 'ho', emergency_or_urgent_care_facility: 'ho', urgent_care_center: 'ho',
  dental_clinic: 'de', outpatient_care_facility: 'cl', primary_care_or_general_clinic: 'cl', walk_in_clinic: 'cl',
  diagnostics_imaging_or_lab_service: 'cl', medical_service: 'cl',
  specialized_health_care: 'sc', specialized_medical_facility: 'sc', surgery: 'sc', behavioral_or_mental_health_clinic: 'sc',
  reproductive_perinatal_and_womens_care: 'sc', pediatric_clinic: 'sc',
  vision_or_eye_care_clinic: 'ey', complementary_and_alternative_medicine: 'kn', physical_medicine_and_rehabilitation: 'kn',
  senior_living_facility: 'kg',
  fashion_and_apparel_store: 'fa', hotel: 'ht', lodging: 'ht', inn: 'ht', bed_and_breakfast: 'ht', resort: 'ht',
  music_venue: 'lv', dance_club: 'lv', comedy_club: 'lv',
  museum: 'mu', art_gallery: 'mu', planetarium: 'mu', science_attraction: 'mu', aquarium: 'mu', zoo: 'mu', cultural_center: 'mu',
  movie_theater: 'th', theatre_venue: 'th', performing_arts_venue: 'th', event_venue: 'th', stadium_arena: 'th',
  arcade: 'gm', gaming_venue: 'gm', casino: 'gm', amusement_park: 'gm',
  department_store: 'dp', shopping_mall: 'dp', superstore: 'dp', warehouse_club_store: 'dp', discount_store: 'dp',
  electronics_store: 'el', hardware_home_and_garden_store: 'hm', books_music_and_video_store: 'bo', sporting_goods_store: 'sg',
  personal_care_and_beauty_store: 'cs',
  arts_crafts_and_hobby_store: 'hb', toys_and_games_store: 'hb', office_supply_store: 'hb', musical_instrument_and_pro_audio_store: 'hb', specialty_store: 'hb',
  flowers_and_gifts_store: 'fl', second_hand_store: 'ub', animal_and_pet_store: 'pt',
  market: 'mk', farmers_market: 'mk', brewery: 'mk', distillery: 'mk', winery: 'mk',
};
const SUB_FALLBACK = { '飲食': 'ef', '生活': 'ls', '医療': 'mo', '商業': 'co' };
function subGroupOf(axis, basic, prim) {
  const p = String(prim || '');
  if (basic === 'restaurant' || basic === 'casual_eatery') {
    if (/sushi|seafood|fish|kaiseki_seafood/.test(p)) return 'su';
    if (/ramen/.test(p)) return 'ra';
    if (/izakaya|gastropub|tapas|pub\b/.test(p)) return 'iz';
    if (/barbecue|steak|yakiniku|korean_bbq/.test(p)) return 'ya';
    if (/japanese|udon|soba|tempura|tonkatsu|okonomiyaki|yakitori|unagi|teppanyaki|shabu|sukiyaki|donburi|curry_house|oden|takoyaki/.test(p)) return 'wa';
    if (/chinese|dim_sum|dumpling|taiwanese|hong_kong|cantonese|szechuan|hot_pot/.test(p)) return 'ch';
    if (/bakery|dessert|candy|chocolat|ice_cream|gelato|donut|frozen_yogurt|patisserie|cake|bagel|creperie|waffle/.test(p)) return 'sw';
    if (/burger|chicken|hot_dog|sandwich|fast_food/.test(p)) return 'ff';
    if (/korean|indian|thai|vietnam|asian|nepal|sri_lanka|singapore|kebab|turkish|middle_eastern|indonesian|malaysian|filipino|halal|afghan|pakistani|bangladeshi|burmese/.test(p)) return 'as';
    if (/italian|french|pizza|spanish|european|german|mediterranean|american|grill|hawaiian|brazilian|mexican|taco|brunch|breakfast|pancake|comfort_food|bistro|diner|steakhouse|greek|portuguese|russian|british|belgian|latin|peruvian|argentin|cajun|southern|western/.test(p)) return 'yo';
    return 'ef';
  }
  if (basic === 'personal_or_beauty_service') {
    if (/hair_salon|barber|hair_extension|hair_replacement|hair_loss|wig/.test(p)) return 'hs';
    if (/beauty_salon|nail|hair_removal|skin_care|wax|tanning|eyelash|eyebrow|threading|makeup|teeth_whitening|foot_care|spa|massage|esthetic/.test(p)) return 'bt';
    return 'ls';
  }
  return SUB_BY_BASIC[basic] || SUB_FALLBACK[axis] || 'co';
}
// キャッシュの記号 → 表示用（軸ごと・多い順）
function subBreakdown(sub) {
  const out = { '飲食': [], '商業': [], '生活': [], '医療': [] };
  for (const [code, n] of Object.entries(sub || {})) {
    const g = SUB_GROUPS[code]; if (!g || !n) continue;
    out[g[0]].push({ label: g[1], n });
  }
  for (const ax of Object.keys(out)) out[ax].sort((a, b) => b.n - a.n);
  return out;
}

// ═══ プリ計算進捗管理 ═══
let buildState = {
  running: false,
  mode: null,  // 'full' | 'incremental'
  startedAt: 0,
  total: 0,
  done: 0,
  errors: 0,
  currentStation: '',
  // 構築中の一時データ
  tempData: null
};

function getBuildStatus() {
  return {
    running: buildState.running,
    mode: buildState.mode,
    startedAt: buildState.startedAt,
    total: buildState.total,
    done: buildState.done,
    errors: buildState.errors,
    currentStation: buildState.currentStation,
    progress: buildState.total > 0 ? (buildState.done / buildState.total * 100).toFixed(1) + '%' : '0%',
    cacheVersion: scoresCache.version,
    cacheStations: Object.keys(scoresCache.stations || {}).length,
    cacheBuiltAt: scoresCache.builtAt,
    cacheBuiltAtStr: scoresCache.builtAt ? new Date(scoresCache.builtAt).toLocaleString('ja-JP') : '未構築'
  };
}

// ═══ プリ計算メインループ ═══

// ━━━ ヘルパー1: 駅リストの生counts取得（並列） ━━━
async function computeRawCountsForStations(stations, intoData) {
  const queue = [];
  for (const st of stations) {
    for (const r of RADII) {
      queue.push({ st, r });
    }
  }
  buildState.total = queue.length;
  buildState.done = 0;
  
  async function worker() {
    while (queue.length > 0) {
      const job = queue.shift();
      if (!job) break;
      const { st, r } = job;
      const sid = st.id || `${st.name}_${st.pref}`;
      buildState.currentStation = `${st.name}_${st.pref} (r=${r})`;
      
      // ★★ 既に計算済みならスキップ（再起動からの再開対応）
      if (intoData[sid] && intoData[sid][`r${r}_raw`] && intoData[sid][`r${r}_sub`]) {
        buildState.done++;
        continue;
      }
      
      try {
        const det = await getRawCountsDetailed(st.lat, st.lng, r);
        if (!intoData[sid]) intoData[sid] = {};
        intoData[sid][`r${r}_raw`] = det.counts;
        intoData[sid][`r${r}_sub`] = det.sub;   // ★v62：お店の種類の内訳
        // 座標と名前情報を保存（ボーナス計算用）
        intoData[sid].lat = st.lat;
        intoData[sid].lng = st.lng;
        intoData[sid].name = st.name;
        intoData[sid].pref = st.pref;
      } catch(e) {
        buildState.errors++;
        console.warn(`[rebuild] エラー ${sid} r=${r}:`, e.message);
      }
      buildState.done++;
      if (buildState.done % 100 === 0) {
        const pct = (buildState.done / buildState.total * 100).toFixed(1);
        const elapsed = ((Date.now() - buildState.startedAt) / 1000).toFixed(0);
        console.log(`[rebuild] ${buildState.done}/${buildState.total} (${pct}%) 経過${elapsed}秒`);
      }
      
      // ★★ 200駅ごとに進捗をディスクに保存（再起動時の復旧用）
      // 全部終わってからの保存だと再起動で全消失するため、こまめに保存
      if (buildState.done % 200 === 0) {
        try {
          const partialData = {
            version: getCurrentQuarterVersion(),
            builtAt: 0,  // 0 = まだ完成してない印
            partial: true,
            axisSig: AXIS_MAP_SIGNATURE,   // ★どのマッピングで数えたかを刻む
            stations: intoData
          };
          fs.writeFileSync(SCORES_CACHE_FILE + '.partial', JSON.stringify(partialData));
          console.log(`[rebuild] 途中保存: ${buildState.done}/${buildState.total}`);
        } catch(e) {
          console.warn('[rebuild] 途中保存失敗:', e.message);
        }
      }
    }
  }
  const workers = [];
  for (let i = 0; i < CONCURRENCY; i++) workers.push(worker());
  await Promise.all(workers);
}

// ━━━ ヘルパー2: 全駅の生countsから globalMax を再計算 ━━━
function recalcGlobalMax(stationsData) {
  for (const r of RADII) {
    const newMax = {'飲食':0, '商業':0, '生活':0, '医療':0};
    Object.values(stationsData).forEach(stData => {
      const counts = stData[`r${r}_raw`];
      if (!counts) return;
      AXES.forEach(axis => {
        if (counts[axis] > newMax[axis]) newMax[axis] = counts[axis];
      });
    });
    // 既存駅で生countsを持ってないやつがあると max が低めに出るので、最低でも前のmaxは維持
    AXES.forEach(axis => {
      const prev = (globalMaxByRadius[String(r)] || {})[axis] || 0;
      if (prev > newMax[axis]) newMax[axis] = prev;
    });
    globalMaxByRadius[String(r)] = newMax;
    console.log(`[rebuild] r=${r} globalMax:`, newMax);
  }
}

// ━━━ ヘルパー3: 駅データのスコア再計算（生countsから、DuckDB不要） ━━━
function recomputeScoresForStations(stationsData, targetIds = null) {
  Object.entries(stationsData).forEach(([sid, stData]) => {
    if (targetIds && !targetIds.has(sid)) return;
    // ボーナスは座標から計算（保存済みなら再利用）
    let bonusObj = stData.bonus;
    if (!bonusObj && stData.lat && stData.lng) {
      bonusObj = calcBonus(stData.lat, stData.lng);
      stData.bonus = bonusObj;
    }
    for (const r of RADII) {
      const counts = stData[`r${r}_raw`];
      if (counts) {
        stData[`r${r}`] = calcScore(counts, r, bonusObj);
      }
    }
  });
}

// ━━━ メインエントリポイント：フル / 差分 両対応 ━━━
async function rebuildScores({ mode = 'full', stations = null } = {}) {
  if (buildState.running) {
    console.log('[rebuild] 既に実行中、スキップ');
    return;
  }
  if (STATIONS.length === 0) {
    console.error('[rebuild] 駅マスタが空、中止');
    return;
  }
  
  buildState.running = true;
  buildState.mode = mode;
  buildState.startedAt = Date.now();
  buildState.errors = 0;
  
  try {
    // ★v11 恒久対策④+⑤: リリース自動解決 → プリフライトチェック
    //   ①STACカタログから最新リリース名を取得（削除済みリリースを掴み続ける事故を防止）
    //   ②本計算前に東京駅で1クエリだけ試し、S3が読めなければ即中止＋Discord通知。
    //     （2026-07-06 事故では5175回全て空振りして25分かけて0駅で「完走」した。
    //      これを1クエリ・数秒で検知して止める）
    await resolveLatestOvertureRelease();
    try {
      await getRawCounts(35.681236, 139.767125, 500);  // 東京駅
      console.log(`[rebuild] プリフライトOK: ${OVERTURE_RELEASE}`);
    } catch(e) {
      console.error(`[rebuild] プリフライト失敗 → ビルド中止: ${e.message}`);
      notifyOps('rebuild中止（Overture S3疎通失敗）',
        `release=${OVERTURE_RELEASE}\n${e.message}\nSTACカタログ確認: https://stac.overturemaps.org/catalog.json`);
      return;  // finallyでrunning解除される。既存キャッシュは無傷のまま
    }
    
    if (mode === 'full') {
      // ─── フル再計算 ─────────────────────────────
      console.log(`[rebuild] FULL モード開始: ${STATIONS.length}駅 × ${RADII.length}半径`);
      
      const newData = {
        version: getCurrentQuarterVersion(),
        builtAt: 0,
        stations: {}
      };
      
      // ★★ .partial ファイルから再開（前回rebuildが途中で止まった場合）
      try {
        const partialFile = SCORES_CACHE_FILE + '.partial';
        if (fs.existsSync(partialFile)) {
          const partial = JSON.parse(fs.readFileSync(partialFile, 'utf8'));
          // ★指紋が違う = 別のマッピングで数えたデータ → 混ぜずに破棄する
          if (partial.axisSig && partial.axisSig !== AXIS_MAP_SIGNATURE) {
            console.warn(`[rebuild] ★.partialのマッピング署名が不一致（${partial.axisSig} ≠ ${AXIS_MAP_SIGNATURE}）→ 破棄してフル再計算`);
            try { fs.unlinkSync(partialFile); } catch(_) {}
          } else if (!partial.axisSig) {
            console.warn('[rebuild] ★.partialに署名が無い（旧形式）→ 破棄してフル再計算');
            try { fs.unlinkSync(partialFile); } catch(_) {}
          } else if (partial.stations && Object.keys(partial.stations).length > 0) {
            newData.stations = partial.stations;
            const resumedCount = Object.keys(partial.stations).length;
            console.log(`[rebuild] 前回の途中保存から再開: ${resumedCount}駅分すでに計算済み`);
          }
        }
      } catch(e) {
        console.warn('[rebuild] .partial読込失敗、フル再計算開始:', e.message);
      }
      
      // Phase 1: 全駅の生counts取得（既に取得済みのデータはスキップされる）
      await computeRawCountsForStations(STATIONS, newData.stations);
      
      // Phase 2: globalMax 確定
      console.log('[rebuild] Phase 2: globalMax確定');
      // フル時は前のmaxに引きずられないようリセット
      globalMaxByRadius = {'500':{'飲食':0,'商業':0,'生活':0,'医療':0},'800':{'飲食':0,'商業':0,'生活':0,'医療':0},'1200':{'飲食':0,'商業':0,'生活':0,'医療':0}};
      recalcGlobalMax(newData.stations);
      
      // Phase 3: 全駅スコア計算
      console.log('[rebuild] Phase 3: 全駅スコア計算');
      recomputeScoresForStations(newData.stations);
      
      // Phase 4: atomic swap
      newData.builtAt = Date.now();
      newData.axisSig = AXIS_MAP_SIGNATURE;   // ★どのマッピングで作ったキャッシュかを刻む
      
      // 前期版保存
      if (scoresCache.builtAt > 0 && Object.keys(scoresCache.stations || {}).length > 0) {
        try {
          fs.writeFileSync(SCORES_CACHE_PREV_FILE, JSON.stringify(scoresCache));
          console.log(`[rebuild] 前期版を保存: v${scoresCache.version}`);
        } catch(e) {
          console.warn('[rebuild] 前期版保存失敗:', e.message);
        }
      }
      
      scoresCache = newData;
      saveScoresCache(scoresCache);
      
      // ★★ 完了したので .partial を削除
      try {
        const partialFile = SCORES_CACHE_FILE + '.partial';
        if (fs.existsSync(partialFile)) {
          fs.unlinkSync(partialFile);
          console.log('[rebuild] .partialファイル削除完了');
        }
      } catch(e) { console.warn('[rebuild] .partial削除失敗:', e.message); }
      
    } else if (mode === 'incremental') {
      // ─── 差分計算（新規駅のみ）─────────────────
      const newStations = stations || [];
      if (newStations.length === 0) {
        console.log('[rebuild] incremental: 対象駅なし、スキップ');
        return;
      }
      console.log(`[rebuild] INCREMENTAL モード開始: ${newStations.length}駅追加`);
      
      // 既存scoresCacheを起点にマージしていく（生countsも保持されてる前提）
      const mergedData = {
        version: scoresCache.version || getCurrentQuarterVersion(),
        builtAt: scoresCache.builtAt,
        stations: JSON.parse(JSON.stringify(scoresCache.stations || {}))
      };
      
      // Phase 1: 新規駅の生counts取得
      await computeRawCountsForStations(newStations, mergedData.stations);
      
      // Phase 2: globalMax 更新判定
      const oldMaxJson = JSON.stringify(globalMaxByRadius);
      recalcGlobalMax(mergedData.stations);
      const newMaxJson = JSON.stringify(globalMaxByRadius);
      const maxChanged = oldMaxJson !== newMaxJson;
      
      if (maxChanged) {
        // 既存駅の中で生countsを持ってるやつは再計算可能
        // 持ってないやつ（旧データ）はスコアそのまま（次のフルで補正される）
        console.log('[rebuild] globalMax 更新検出 → 生counts持ちの既存駅も再計算');
        let recomputedCount = 0, skippedCount = 0;
        Object.entries(mergedData.stations).forEach(([sid, stData]) => {
          let hasRaw = false;
          for (const r of RADII) {
            if (stData[`r${r}_raw`]) hasRaw = true;
          }
          if (hasRaw) {
            // ボーナス（座標から計算、保存済みなら再利用）
            let bonusObj = stData.bonus;
            if (!bonusObj && stData.lat && stData.lng) {
              bonusObj = calcBonus(stData.lat, stData.lng);
              stData.bonus = bonusObj;
            }
            for (const r of RADII) {
              if (stData[`r${r}_raw`]) {
                stData[`r${r}`] = calcScore(stData[`r${r}_raw`], r, bonusObj);
              }
            }
            recomputedCount++;
          } else {
            skippedCount++;
          }
        });
        console.log(`[rebuild] スコア再計算: ${recomputedCount}駅, スキップ(生counts無): ${skippedCount}駅`);
      } else {
        // globalMax 不変 → 新規駅のみスコア計算
        console.log('[rebuild] globalMax 維持 → 新規駅のみスコア計算');
        const newIds = new Set(newStations.map(st => st.id || `${st.name}_${st.pref}`));
        recomputeScoresForStations(mergedData.stations, newIds);
      }
      
      mergedData.builtAt = Date.now();
      mergedData.version = getCurrentQuarterVersion();
      mergedData.axisSig = AXIS_MAP_SIGNATURE;
      
      // atomic swap
      scoresCache = mergedData;
      saveScoresCache(scoresCache);
      
      // ★v11: incremental 完了時も古い .partial を掃除
      //   （残っていると次回 full が古い途中データから再開してしまう）
      try {
        const partialFile = SCORES_CACHE_FILE + '.partial';
        if (fs.existsSync(partialFile)) {
          fs.unlinkSync(partialFile);
          console.log('[rebuild] .partialファイル削除完了(incremental)');
        }
      } catch(e) { console.warn('[rebuild] .partial削除失敗:', e.message); }
    }
    
    const elapsed = ((Date.now() - buildState.startedAt) / 1000).toFixed(0);
    console.log(`[rebuild] 完了: mode=${mode}, ${elapsed}秒, ${Object.keys(scoresCache.stations).length}駅, errors=${buildState.errors}`);
  } catch(e) {
    console.error('[rebuild] エラー:', e);
  } finally {
    buildState.running = false;
    buildState.tempData = null;
    buildState.mode = null;
  }
}

// 後方互換のラッパー（旧コードからの呼び出し用）
async function rebuildAllScores() {
  return rebuildScores({ mode: 'full' });
}

// 現在の四半期バージョン文字列
function getCurrentQuarterVersion() {
  const d = new Date();
  const q = Math.floor(d.getMonth() / 3) + 1;
  return `${d.getFullYear()}-Q${q}`;
}

// 再計算モード判定（none / incremental / full）
function checkRebuildMode() {
  const cacheStations = scoresCache.stations || {};
  const cacheIds = new Set(Object.keys(cacheStations));
  
  // 空キャッシュ → フル
  if (cacheIds.size === 0) {
    return { mode: 'full', reason: 'empty cache' };
  }
  
  // ★カテゴリマッピングが変わっている → 必ずフル
  //   差分にすると「旧マッピングで数えた駅」と「新マッピングで数えた駅」が
  //   1つのキャッシュに同居し、globalMax も駅間の比較も壊れる。
  if (scoresCache.axisSig !== AXIS_MAP_SIGNATURE) {
    return { mode: 'full', reason: `カテゴリマッピング変更検知（${scoresCache.axisSig || '署名なし'} → ${AXIS_MAP_SIGNATURE}）` };
  }
  
  // 四半期超過 → フル
  if (Date.now() - (scoresCache.builtAt || 0) > QUARTER_MS) {
    return { mode: 'full', reason: 'quarter expired' };
  }
  
  // 新規駅検出
  const newStations = STATIONS.filter(st => {
    const sid = st.id || `${st.name}_${st.pref}`;
    return !cacheIds.has(sid);
  });
  
  // ★v11 恒久対策③: 駅マスタ再編（県移動・駅名改称・削除）の検知。
  //   「キャッシュにあるがマスタに無いID（孤児）」と「新規ID」が同時に存在する場合、
  //   それは駅追加ではなくキーの付け替え（例: 京成小岩_千葉県→_東京都）。
  //   incremental だと旧キーが残ったまま新キーだけ追加され、globalMax・駅数の整合が崩れるため、
  //   フル再計算に切り替えて一から作り直す。
  if (newStations.length > 0) {
    const masterIds = new Set(STATIONS.map(st => st.id || `${st.name}_${st.pref}`));
    const orphanCount = [...cacheIds].filter(id => !masterIds.has(id)).length;
    if (orphanCount > 0) {
      return { mode: 'full', reason: `駅マスタ再編検知（新規${newStations.length}駅・孤児${orphanCount}駅）` };
    }
    return { mode: 'incremental', stations: newStations, reason: `${newStations.length}駅追加検出` };
  }
  
  return { mode: 'none', reason: 'up-to-date' };
}

// 旧API（後方互換）
function needsRebuild() {
  const r = checkRebuildMode();
  return r.mode !== 'none';
}

// ═══════════════════════════════════════════════════════════════
// API エンドポイント
// ═══════════════════════════════════════════════════════════════

// 一括取得API（メイン）
app.get('/api/all-scores', (req, res) => {
  const radius = parseInt(req.query.radius) || 800;
  const rKey = `r${radius}`;
  
  const cacheStations = scoresCache.stations || {};
  const stationCount = Object.keys(cacheStations).length;
  
  // ─── 空 or 不完全キャッシュ → 503 でクライアントにフォールバック誘導 ───
  // ★v11 恒久対策②-c: 不完全キャッシュ（駅マスタの95%未満）も 503 に含める。
  //   フロントは 503 を受けると localStorage の旧データで継続表示する実装があるため、
  //   ユーザーには「古いが正しいスコア」が見え続ける（0の羅列にはならない）。
  if (stationCount === 0 || !isCacheComplete(scoresCache)) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(503).json({
      error: 'building',
      message: 'スコアキャッシュを構築中です',
      buildState: {
        running: buildState.running,
        mode: buildState.mode,
        progress: buildState.total > 0 ? (buildState.done / buildState.total * 100).toFixed(1) + '%' : '0%',
        done: buildState.done,
        total: buildState.total
      }
    });
    return;
  }
  
  // ─── Cache-Control：計算中は no-store、安定時は5分 ───
  if (buildState.running) {
    res.setHeader('Cache-Control', 'no-store');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=300');  // 5分（旧30日→大幅短縮）
  }
  
  const result = {
    version: scoresCache.version,
    builtAt: scoresCache.builtAt,
    radius,
    building: buildState.running,
    stations: {}
  };
  
  // 該当半径のスコアがある駅だけ返す（生countsは送らない）
  Object.entries(cacheStations).forEach(([sid, data]) => {
    if (data[rKey]) {
      result.stations[sid] = data[rKey];
    }
  });
  
  console.log(`[/api/all-scores] r=${radius} ${Object.keys(result.stations).length}駅返却 ${buildState.running ? '(計算中)' : ''}`);
  res.json(result);
});

// 個別駅取得（後方互換）
app.get('/api/score', async (req, res) => {
  try {
    let lat, lng, llStr;
    if (req.query.ll) {
      llStr = req.query.ll;
      [lat, lng] = llStr.split(',').map(Number);
    } else {
      lat = parseFloat(req.query.lat);
      lng = parseFloat(req.query.lng);
      llStr = `${lat},${lng}`;
    }
    const r = parseInt(req.query.radius) || 800;
    const rKey = `r${r}`;
    
    // ★v10 🟡-4: 座標範囲チェック（日本国内のみ受付）
    //   NaN/Infinity/関東外座標でのキャッシュミス→S3クエリを抑制。
    //   範囲: 緯度20〜46（沖縄〜北海道）、経度122〜154（与那国〜南鳥島）。
    //   攻撃座標を投げてキャッシュミスを誘発する手口を弾く。
    if (!isFinite(lat) || !isFinite(lng) || lat < 20 || lat > 46 || lng < 122 || lng > 154) {
      return res.status(400).json({ error: 'invalid coordinates', score: 0, details: {} });
    }
    
    // ★v10 🟡-8: キャッシュ参照は Map で O(1) 引き。
    //   旧: scoresCache.stations 全件ループ × STATIONS.find = O(N²)（1737駅で約300万比較）
    //   新: scoresCache.stations 全件ループ × STATIONS_BY_ID.get = O(N)
    let foundData = null;
    for (const [sid, data] of Object.entries(scoresCache.stations || {})) {
      const st = STATIONS_BY_ID.get(sid);
      if (st && Math.abs(st.lat - lat) < 0.0001 && Math.abs(st.lng - lng) < 0.0001) {
        foundData = data[rKey];
        break;
      }
    }
    
    if (foundData) {
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.json({ ...foundData, cached: true, source: 'precomputed' });
    }
    
    // プリ計算にない（新規駅など）→ 動的計算
    console.log(`[/api/score] cache miss: ${llStr} r=${r}`);
    const counts = await getRawCounts(lat, lng, r);
    const bonusObj = calcBonus(lat, lng);
    const result = calcScore(counts, r, bonusObj);
    res.json({ ...result, cached: false });
    
  } catch(e) {
    console.error('[/api/score] error:', e.message);
    res.status(500).json({ error: e.message, score: 0, details: {} });
  }
});

// 状態取得（認証なし版：プリ計算進捗の確認用、誰でも見れる）
app.get('/api/status', (req, res) => {
  res.json({
    ...getBuildStatus(),
    quarterVersion: getCurrentQuarterVersion(),
    axisSignature: AXIS_MAP_SIGNATURE,
    cacheAxisSignature: scoresCache.axisSig || null,
    needsRebuild: needsRebuild(),
    stationsLoaded: STATIONS.length,
    radii: RADII,
    globalMax: globalMaxByRadius
  });
});

// ─── バージョン確認（フロントの自動更新用・超軽量） ───
// フロント側が起動時/定期的にこれを叩き、builtAt が進んでいたら
// 自動でキャッシュをクリアして最新データに更新する。
// rebuild 完了で scoresCache.builtAt が Date.now() に更新される度に、
// 全ユーザーが次回アクセス時に自動で最新化される。
app.get('/api/version', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  // ★v11 恒久対策②-b: 配信ガード。キャッシュが不完全な間は builtAt を 0 で返す。
  //   フロントの checkAndUpdate は serverBuiltAt が falsy なら何もしない実装のため、
  //   「新しいデータを取得しました」→不完全データへの切替、が構造的に起きなくなる。
  //   （ユーザーは手元の localStorage キャッシュで旧スコア表示を継続できる）
  const complete = isCacheComplete(scoresCache);
  res.json({
    builtAt: complete ? (scoresCache.builtAt || 0) : 0,
    version: scoresCache.version || 'unknown',
    building: buildState.running,
    cacheComplete: complete,
    serverTime: Date.now(),
    // ★v12：アプリ向けの4項目（環境変数が空なら入れない）
    ...appConfigFromEnv()
  });
});

// ★v12：アプリ向けの設定を Railway の環境変数から作る
//   空・未設定の項目は返さない。値の前後の空白は落とす。
function appConfigFromEnv() {
  const pick = (name) => (process.env[name] || '').trim();
  const out = {};
  // ★v13：手入力（Railway）が優先。無ければ App Store から自動で取った値。
  const manualVersion = pick('LATEST_VERSION');
  const latestVersion = manualVersion || storeInfo.version;
  const latestNote = pick('LATEST_NOTE') || (manualVersion ? '' : storeInfo.note);
  const tileUrl = pick('TILE_URL');
  const tileAttribution = pick('TILE_ATTRIBUTION');
  if (latestVersion) out.latestVersion = latestVersion;
  if (latestNote) out.latestNote = latestNote;
  if (tileUrl) out.tileUrl = tileUrl;
  if (tileAttribution) out.tileAttribution = tileAttribution;
  // ★v14：駅コメントの版（配れるときだけ）
  if (stationText.version) out.textVersion = stationText.version;
  return out;
}

// ★v14：駅コメント（station_text.json）を読み込んでおく
//   ★検査を通ったものだけ配る。通らなければ何も配らない（アプリは同梱のまま）。
const STATION_TEXT_FILE = path.join(__dirname, 'station_text.json');
const stationText = { raw: '', version: '', count: 0 };
function loadStationText() {
  try {
    if (!fs.existsSync(STATION_TEXT_FILE)) {
      console.log('[v14] station_text.json なし（コメントは配らない）');
      return;
    }
    const raw = fs.readFileSync(STATION_TEXT_FILE, 'utf8');
    const d = JSON.parse(raw);
    const info = d && d.info;
    const count = info && typeof info === 'object' ? Object.keys(info).length : 0;
    const version = typeof d.version === 'string' ? d.version.trim() : '';
    if (d.schema !== 1) throw new Error('schema が 1 ではない');
    if (!version) throw new Error('version が空');
    if (count < 8000) throw new Error('駅が少なすぎる: ' + count);
    stationText.raw = raw;
    stationText.version = version;
    stationText.count = count;
    console.log(`[v14] 駅コメントを配信: version=${version}／${count}駅／${Math.round(Buffer.byteLength(raw) / 1024)}KB`);
  } catch (e) {
    console.warn('[v14] station_text.json を配れない（アプリは同梱のまま）:', e.message);
  }
}
loadStationText();

// ★v51：駅ごとの紹介文（station_about.json）。無ければ紹介文なしで今までどおり。
//   ★20字コメント（station_text.json）とは別のファイルにしてある。
//     紹介文は少しずつ書き足していくので、8,980駅そろっていなくても配れるように。
const STATION_ABOUT_FILE = path.join(__dirname, 'station_about.json');
const stationAbout = { map: {}, version: '', count: 0 };
function loadStationAbout() {
  try {
    if (!fs.existsSync(STATION_ABOUT_FILE)) {
      console.log('[v51] station_about.json なし（紹介文は出さない）');
      return;
    }
    const d = JSON.parse(fs.readFileSync(STATION_ABOUT_FILE, 'utf8'));
    if (!d || d.schema !== 1) throw new Error('schema が 1 ではない');
    const src = d.about;
    if (!src || typeof src !== 'object' || Array.isArray(src)) throw new Error('about が無い');
    const map = {};
    let dropped = 0;
    for (const k of Object.keys(src)) {
      const v = src[k];
      const text = typeof v === 'string' ? v.trim() : '';
      if (!text || text.length > 600) { dropped++; continue; }
      map[k] = text;
    }
    stationAbout.map = map;
    stationAbout.version = typeof d.version === 'string' ? d.version.trim() : '';
    stationAbout.count = Object.keys(map).length;
    console.log(`[v51] 駅の紹介文を読み込んだ: version=${stationAbout.version}／${stationAbout.count}駅${dropped ? '（捨てた ' + dropped + ' 件）' : ''}`);
  } catch (e) {
    console.warn('[v51] station_about.json を使えない（紹介文なしで動く）:', e.message);
  }
}
loadStationAbout();
const aboutOf = (id) => stationAbout.map[id] || '';
// ★v72：路線・市区町村の紹介文（station_guides.json）。line は路線名、area は「市区町村_県」
const guides = { line: {}, area: {}, pref: {}, version: '' };
try {
  const d = JSON.parse(fs.readFileSync(path.join(__dirname, 'station_guides.json'), 'utf8'));
  for (const k of ['line', 'area', 'pref']) for (const [n, v] of Object.entries(d[k] || {})) if (typeof v === 'string' && v.trim() && v.length <= 600) guides[k][n] = v.trim();
  guides.version = String(d.version || '');
  console.log(`[v72] 路線・市区町村の紹介文: 路線${Object.keys(guides.line).length}／市区町村${Object.keys(guides.area).length}／都道府県${Object.keys(guides.pref).length}（${guides.version}）`);
} catch (e) { console.warn('[v72] station_guides.json を使えない（紹介文なしで動く）:', e.message); }
// 紹介文の頭を、文の切れ目（。）で max 字以内に切る。最初の1文が長ければ、その1文だけを返す。
function aboutLead(text, max) {
  const parts = String(text || '').split('。').map((x) => x.trim()).filter(Boolean);
  if (!parts.length) return '';
  let out = parts[0] + '。';
  for (let i = 1; i < parts.length; i++) {
    if ((out + parts[i] + '。').length > max) break;
    out += parts[i] + '。';
  }
  return out;
}

app.get('/api/station-text', (req, res) => {
  if (!stationText.raw) return res.status(404).json({ error: 'no station text' });
  res.set('Content-Type', 'application/json; charset=utf-8');
  res.set('Cache-Control', 'public, max-age=300');
  res.send(stationText.raw);
});

// ═══════════════════════════════════════════════════════════════
// ★v15：駅ページ（SEO）  /station/:pref/:name  と  /sitemap.xml
//   ・全8,980駅の「この駅はどんな街？」を、アクセスが来たときに組み立てる
//   ・★作ったページは1日（点数の再計算があれば即）捨てる
//   ・★ここで何が起きても /api/* には影響しない（try/catch で閉じる）
// ═══════════════════════════════════════════════════════════════
const STATION_YOMI = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'station_yomi.json'), 'utf8')); }
  catch (e) { console.warn('[v15] station_yomi.json なし（ふりがな無しで出す）'); return {}; }
})();
// ★v27：駅名標の ← 前の駅／次の駅 →（アプリ 2.0.0 の station_neighbors.dart と同じ中身）
//   形：駅ID → { 路線名: '前の駅|次の駅' }。無ければ従来の「近い2駅」で出す。
//   ★データの出どころ：HeartRails Express（無料で使う条件＝クレジット表記。フッターに載せる）
const STATION_NEIGHBORS = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'station_neighbors.json'), 'utf8')); }
  catch (e) { console.warn('[v27] station_neighbors.json なし（駅名標の左右は近い2駅で出す）'); return {}; }
})();
const SITE = 'https://machimegu.com';
const APP_STORE_URL = 'https://apps.apple.com/jp/app/id6804345019';
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.machimegu.app';
const RANK_COLOR = { S: '#E8455A', A: '#F28C28', B: '#D9B21F', C: '#3CB371', D: '#5B8DEF' };
const AXIS_COLOR = { '飲食': '#F0506E', '商業': '#8B6CF0', '生活': '#3B9BF0', '医療': '#F08A30', 'ボーナス': '#D4A020' };
// ★v62：5つ目の軸の表示名。アプリ 3.0.1 が App Store に出たら「ボーナス」→「魅力」に自動で切り替わる
//   （ともき決定 2026-10-25。データの名前は 'ボーナス' のまま、見せる名前だけ変える）
function _verGte(a, b) {
  const x = String(a || '').split('.').map((n) => parseInt(n) || 0), y = String(b).split('.').map((n) => parseInt(n) || 0);
  for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); }
  return true;
}
function axisLabel(ax) { return ax === 'ボーナス' && _verGte(storeInfo.version, '3.0.1') ? '魅力' : ax; }
// ★v62：円グラフの色（軸の色を白に寄せて段階をつける）
function _shade(hex, t) {
  const n = parseInt(String(hex).slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = (c) => Math.round(c + (255 - c) * t);
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}
const PIE_STEPS = [0, 0.18, 0.33, 0.46, 0.57, 0.66, 0.74, 0.81];
// 内訳の円グラフ（上位8つ＋そのほか）。2つ未満なら出さない
function pieHtml(ax, list, radius) {
  const tot = list.reduce((a, x) => a + x.n, 0);
  if (!tot || list.filter((x) => x.label !== 'そのほか').length < 2) return '';
  // 「そのほか」（分類できなかった分）は、小さい種類と一緒に最後へまとめる
  const named = list.filter((x) => x.label !== 'そのほか');
  let top = named.slice(0, 8);
  const rest = named.slice(8).reduce((a, x) => a + x.n, 0) + list.filter((x) => x.label === 'そのほか').reduce((a, x) => a + x.n, 0);
  if (rest > 0) top = top.concat([{ label: 'そのほか', n: rest }]);
  let acc = 0;
  const stops = [], lis = [];
  top.forEach((x, i) => {
    const col = _shade(AXIS_COLOR[ax], x.label === 'そのほか' ? 0.9 : (PIE_STEPS[i] ?? 0.9));
    const a0 = acc / tot * 360; acc += x.n; const a1 = acc / tot * 360;
    stops.push(`${col} ${a0.toFixed(1)}deg ${a1.toFixed(1)}deg`);
    const pct = Math.round(x.n / tot * 100);
    lis.push(`<li><i style="background:${col}"></i>${esc(x.label)}<b>${pct < 1 ? '1%未満' : pct + '%'}</b></li>`);
  });
  return `<div class="pie"><div class="pc" style="background:conic-gradient(${stops.join(',')})" role="img" aria-label="${esc(ax)}のお店の種類の割合"></div><ul>${lis.join('')}</ul></div><p class="pnote">${esc(ax)}のお店の種類の割合（駅から${radius}m・目安）</p>`;
}
const AXIS_UNIT = { '飲食': '店', '商業': '店', '生活': '件', '医療': '件' };

// ★v66：駅名の出し方（アプリの stationLabel と同じ決まり）
const TRAM_STOPS_NAMED_EKI = new Set(['富山駅', '高岡駅', '広島駅', '横川駅', '松山市駅', '福井駅']);
function ekiName(name) {
  const n = String(name || '');
  if (TRAM_STOPS_NAMED_EKI.has(n)) return n + '電停';
  if (n.endsWith('駅')) return n;
  return n + '駅';
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
// ★v46：順位つき一覧の構造化データ（県・路線・市区町村・ランキング）
function itemListLd(name, sts) {
  const items = (sts || []).filter((x) => x && x.name && x.pref).map((st, i) => ({ '@type': 'ListItem', position: i + 1, name: `${ekiName(st.name)}`, url: stationUrl(st) }));
  if (!items.length) return '';
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name, itemListElement: items })}</script>`;
}
function stationUrl(st) { return `${SITE}/station/${encodeURIComponent(st.pref)}/${encodeURIComponent(st.name)}`; }
function lineUrl(l) { return `${SITE}/line/${encodeURIComponent(l)}`; }
function areaUrl(pref, city) { return `${SITE}/area/${encodeURIComponent(pref)}/${encodeURIComponent(city)}`; }
function stationsOfArea(pref, city) { return STATIONS.filter((o) => o.pref === pref && (textOf(o.id) || {}).location === city); }
function areaRankOf(st, city) {
  const arr = stationsOfArea(st.pref, city).map((o) => [o.id, (scoreOf(o.id) || {}).score || 0]).sort((a, b) => b[1] - a[1]);
  const i = arr.findIndex(([id]) => id === st.id); return i < 0 ? 0 : i + 1;
}
function scoreOf(id) {
  const c = scoresCache.stations && scoresCache.stations[id];
  return c && c.r500 ? c.r500 : null;
}
function textOf(id) {
  if (!stationText.raw) return null;
  if (!stationText._parsed) { try { stationText._parsed = JSON.parse(stationText.raw).info || {}; } catch (_) { stationText._parsed = {}; } }
  return stationText._parsed[id] || null;
}
function ridersNum(s) {
  if (!s) return 0;
  const m = String(s).match(/([\d.]+)\s*(万)?/);
  if (!m) return 0;
  return parseFloat(m[1]) * (m[2] ? 10000 : 1);
}
function yearNum(s) { const m = String(s || '').match(/(\d{4})/); return m ? +m[1] : 0; }
function distM(a, b, c, d) {
  const R = 6371000, p1 = a * Math.PI / 180, p2 = c * Math.PI / 180;
  const dl = (c - a) * Math.PI / 180, dg = (d - b) * Math.PI / 180;
  const x = Math.sin(dl / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dg / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

// ── 順位表（点数の再計算ごとに作り直す）──────────────
let _rankIdx = { builtAt: -1 };
function rankIndex() {
  if (_rankIdx.builtAt === scoresCache.builtAt && stationText._parsedAt === stationText.version) return _rankIdx;
  const all = [], byPref = {}, byLine = {}, riders = [], oldByPref = {}, areaCount = {};
  for (const st of STATIONS) {
    const sc = scoreOf(st.id); const s = sc ? sc.score : 0;
    all.push([st.id, s]);
    (byPref[st.pref] = byPref[st.pref] || []).push([st.id, s]);
    for (const l of st.lines || []) (byLine[l] = byLine[l] || []).push([st.id, s]);
    const t = textOf(st.id);
    riders.push([st.id, ridersNum(t && t.riders)]);
    const y = yearNum(t && t.opened);
    if (y) (oldByPref[st.pref] = oldByPref[st.pref] || []).push([st.id, y]);
    if (t && t.location) { const ak = `${t.location}_${st.pref}`; areaCount[ak] = (areaCount[ak] || 0) + 1; }
  }
  const toRank = (arr, asc) => {
    arr.sort((a, b) => asc ? a[1] - b[1] : b[1] - a[1]);
    const m = new Map(); arr.forEach(([id], i) => m.set(id, i + 1)); return { m, n: arr.length };
  };
  const idx = { builtAt: scoresCache.builtAt, all: toRank(all), pref: {}, line: {}, riders: toRank(riders), old: {}, areaCount };
  for (const p in byPref) idx.pref[p] = toRank(byPref[p]);
  for (const l in byLine) idx.line[l] = toRank(byLine[l]);
  for (const p in oldByPref) idx.old[p] = toRank(oldByPref[p], true);
  stationText._parsedAt = stationText.version;
  _rankIdx = idx; return idx;
}

// ── 近くの駅（同じ路線で近い2つ×路線 ＋ 距離で近い順、最大8）──
// ★v27：駅名標の前後の駅を、駅の路線の並び（メジャー順）の先頭から探す
//   名前→駅の引き当ては、同じ路線に乗っている同名駅を優先し、無ければ一番近い同名駅。
let _byName = null;
function stationsNamed(name) {
  if (!_byName) {
    _byName = new Map();
    for (const o of STATIONS) { if (!_byName.has(o.name)) _byName.set(o.name, []); _byName.get(o.name).push(o); }
  }
  return _byName.get(name) || [];
}
function findNeighbor(name, line, st) {
  if (!name) return null;
  const c = stationsNamed(name).filter((o) => o.id !== st.id);
  if (!c.length) return null;
  const on = c.filter((o) => (o.lines || []).includes(line));
  const pool = on.length ? on : c;
  return pool.slice().sort((a, b) => distM(st.lat, st.lng, a.lat, a.lng) - distM(st.lat, st.lng, b.lat, b.lng))[0];
}
function signNeighbors(st) {
  const nb = STATION_NEIGHBORS[st.id];
  if (!nb) return null;
  for (const l of st.lines || []) {
    const v = nb[l];
    if (typeof v !== 'string' || !v.includes('|')) continue;
    const [p, n] = v.split('|');
    const prev = findNeighbor(p, l, st), next = findNeighbor(n, l, st);
    if (prev || next) return { line: l, prev, next };
  }
  return null;
}

function nearbyOf(st) {
  const cand = [];
  for (const o of STATIONS) {
    if (o.id === st.id) continue;
    if (Math.abs(o.lat - st.lat) > 0.1 || Math.abs(o.lng - st.lng) > 0.12) continue;
    cand.push([o, distM(st.lat, st.lng, o.lat, o.lng)]);
  }
  cand.sort((a, b) => a[1] - b[1]);
  const out = [], seen = new Set();
  for (const l of st.lines || []) {
    let k = 0;
    for (const [o, d] of cand) {
      if (k >= 2) break;
      if ((o.lines || []).includes(l) && !seen.has(o.id)) { out.push([o, d, l]); seen.add(o.id); k++; }
    }
  }
  for (const [o, d] of cand) {
    if (out.length >= 8) break;
    if (!seen.has(o.id)) { out.push([o, d, null]); seen.add(o.id); }
  }
  return out.slice(0, 8).sort((a, b) => a[1] - b[1]);
}

// ═══ ★v20：サイト共通のデザイン（明るい昼の空・駅名標がモチーフ）═══
const FONT_LINKS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&family=Noto+Sans+JP:wght@400;700&display=swap" rel="stylesheet">`;
const D = require('./design').init({ esc, stationUrl, lineUrl, areaUrl, prefUrl, scoreOf, textOf, RANK_COLOR, STATIONS, guides });
const SITE_CSS = `
:root{--sky:#EAF4FA;--paper:#FFFFFF;--ink:#1F2A44;--sub:#5B687B;--line:#D6E3EB;--pin:#F26B3A;--blue:#2F8CC6;--sun:#FFD66B;--leaf:#4FA877;--tile:#F4F9FC}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--sky);color:var(--ink);font-family:"Noto Sans JP",-apple-system,"Hiragino Sans",sans-serif;font-size:16px;line-height:1.8}
h1,h2,h3,.maru{font-family:"Zen Maru Gothic","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif}
a{color:#1B6FA6}
main{max-width:760px;margin:0 auto;padding:0 18px 24px}
.top{display:flex;align-items:center;justify-content:space-between;gap:10px;max-width:760px;margin:0 auto;padding:12px 18px}
.top .brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink);min-width:0}
.top .brand img{width:40px;height:40px;border-radius:10px;flex:none;box-shadow:0 2px 6px rgba(31,42,68,.15)}
.top .brand b{font-family:"Zen Maru Gothic",sans-serif;font-size:19px;font-weight:900;display:block;line-height:1.2;white-space:nowrap}
.top .brand span{font-size:11px;color:var(--sub);display:block;line-height:1.35}
.top .tb{flex:none;display:flex;align-items:center}
.hsearch{flex:1 1 220px;max-width:300px;min-width:0;display:flex;align-items:center;background:rgba(255,255,255,.88);border:1px solid var(--line);border-radius:999px;padding:0 4px 0 14px;height:38px}
.hsearch input{flex:1;min-width:0;border:0;background:transparent;font-size:15px;color:var(--ink);outline:none;padding:0;height:100%;-webkit-appearance:none;appearance:none}
.hsearch input::placeholder{color:#8B97A8}
.hsearch input::-webkit-search-cancel-button{display:none}
.hsearch button{flex:none;border:0;background:var(--blue);color:#fff;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;cursor:pointer;padding:0}
.top{flex-wrap:wrap}
@media(max-width:640px){.hsearch{order:3;flex:1 1 100%;max-width:none;height:42px}.hsearch input{font-size:16px}}
@media(min-width:641px){.hsearch{flex:1 1 160px;min-width:150px;max-width:280px}}
@media(min-width:1000px){.top{max-width:1000px}}
.badge{display:inline-flex;align-items:center;margin:4px;vertical-align:middle}.badge img{display:block}
.block{margin:34px 0}
h2{font-size:21px;font-weight:700;margin:0 0 12px;line-height:1.4}
.note{color:var(--sub);font-size:14px;margin:0 0 12px}
.list{list-style:none;margin:0;background:var(--paper);border-radius:16px;padding:4px 16px}
.list li{padding:12px 0;border-bottom:1px solid var(--line)}.list li:last-child{border:0}
.list small{color:var(--sub);margin-left:6px}
.rk{display:inline-block;min-width:24px;text-align:center;border-radius:6px;font-weight:900;color:#fff;font-size:12px;margin-right:6px;padding:1px 4px;line-height:1.6}
.rk[style*="#D9B21F"]{color:#3A2C00}
.chips{margin:0}.chips a{display:inline-block;margin:4px 6px 4px 0;padding:7px 14px;border-radius:999px;background:var(--paper);border:1px solid var(--line);color:var(--ink);text-decoration:none;font-size:14px;line-height:1.5}
form.find{display:flex;gap:8px}
form.find input{flex:1;min-width:0;font-size:16px;padding:14px 16px;border-radius:14px;border:2px solid var(--line);background:#fff;color:var(--ink)}
form.find input:focus{outline:none;border-color:var(--blue)}
form.find button{font-size:16px;font-weight:700;padding:0 22px;border:0;border-radius:14px;background:var(--pin);color:#fff;font-family:"Zen Maru Gothic",sans-serif;cursor:pointer}
a:focus-visible,button:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
footer{color:var(--sub);font-size:12px;text-align:center;padding:34px 0 10px;line-height:1.9}footer a{color:var(--sub);margin:0 8px}
.sns{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:0 0 12px}
.sns a{display:inline-flex;align-items:center;gap:8px;color:#fff;border-radius:999px;padding:9px 16px;font-size:14px;font-weight:700;text-decoration:none;margin:0;box-shadow:0 4px 12px rgba(31,42,68,.18)}
.sns a.x{background:#000}
.sns a.ig{background:linear-gradient(45deg,#F58529 0%,#DD2A7B 45%,#8134AF 78%,#515BD4 100%)}
.crumbs{font-size:13px;color:var(--sub);margin:4px 0 0}.crumbs a{color:var(--sub)}
/* 駅名標 */
.sign{background:#fff;border-radius:14px;box-shadow:0 2px 0 var(--line),0 12px 32px rgba(31,42,68,.10);overflow:hidden;text-align:center}
.sign .y{font-size:15px;letter-spacing:.35em;color:var(--sub);padding:18px 12px 0}
.sign .n{font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:clamp(40px,11vw,74px);line-height:1.2;letter-spacing:.06em;padding:0 12px;word-break:keep-all;overflow-wrap:anywhere}
.sign .p{font-size:13px;color:var(--sub);padding:2px 12px 14px}
.sign .band{height:14px}
.sign .lr{display:flex;justify-content:space-between;gap:10px;padding:10px 16px 14px;font-size:17px;font-weight:700;text-align:left;line-height:1.4}
.sign .lr a{color:var(--ink);text-decoration:none}.sign .lr .r{text-align:right}.sign .lr small{display:block;color:var(--sub);font-size:12px;font-weight:400}
/* 空と街並み */
.skyhead{background:linear-gradient(180deg,#BFE2F5 0%,#DDF0FA 55%,var(--sky) 100%);position:relative}
.scene{display:block;width:100%;height:clamp(150px,19vw,230px)}
.track{display:block;width:100%;height:14px;margin:6px 0}
/* 路線図（使い方） */
.route{list-style:none;margin:0;padding:6px 0 6px 6px;position:relative}
.route:before{content:"";position:absolute;left:23px;top:30px;bottom:44px;width:6px;border-radius:3px;background:var(--blue)}
.route li{position:relative;padding:10px 0 10px 58px;min-height:52px}
.route li .st{position:absolute;left:4px;top:8px;width:44px;height:44px;border-radius:50%;background:#fff;border:5px solid var(--blue);display:grid;place-items:center;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:17px;color:var(--ink)}
.route li.goal .st{border-color:var(--pin);background:var(--pin);color:#fff}
.route li b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-size:18px;line-height:1.4}
.route li span{color:var(--sub);font-size:14px;line-height:1.6}
/* 切符（できること） */
.tickets{display:grid;gap:14px}
.ticket{display:grid;grid-template-columns:78px 1fr;background:#FFFDF7;border-radius:12px;position:relative;box-shadow:0 1px 0 #EADFCB,0 8px 22px rgba(120,90,40,.08);
  -webkit-mask:radial-gradient(circle 9px at 78px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at 78px 100%,#0000 98%,#000) bottom/100% 51% no-repeat;
  mask:radial-gradient(circle 9px at 78px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 9px at 78px 100%,#0000 98%,#000) bottom/100% 51% no-repeat}
.ticket .stub{display:grid;place-items:center;font-size:30px;border-right:2px dashed #E6D6BC;border-radius:12px 0 0 12px}
.ticket .body{padding:14px 16px}
.ticket b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-size:18px;line-height:1.4;margin-bottom:2px}
.ticket span{color:#4A566A;font-size:15px;line-height:1.7}
.ticket small{display:block;color:#B49468;font-size:11px;letter-spacing:.08em;margin-top:6px}
/* 駅ナンバリング風の順位 */
.no{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;border:3px solid var(--blue);font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:13px;margin-right:8px;background:#fff;vertical-align:middle;line-height:1}
.no.hi{border-color:var(--pin)}
@media (max-width:520px){.top .tb .badge:nth-child(2){display:none}}
.regions{display:grid;gap:12px}.regions div{background:#fff;border-radius:14px;padding:10px 12px}.regions b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-size:14px;color:var(--sub);margin:0 0 2px}
.regions .chips a{background:var(--tile);border-color:transparent}
/* アプリの誘い */
.invite{background:linear-gradient(180deg,#FFF7EE 0%,#FFE1C7 55%,#FFC9A8 100%);border-radius:22px;padding:26px 20px 0;text-align:center;overflow:hidden}
.invite .scene{margin:14px -20px 0;width:calc(100% + 40px);height:clamp(120px,17vw,190px)}
.invite img.icon{width:72px;height:72px;border-radius:18px;box-shadow:0 4px 14px rgba(242,107,58,.25)}
.invite h2{margin:10px 0 4px;font-size:24px}.invite .pitch{margin:0 0 12px;color:var(--sub)}
.invite ul{list-style:none;padding:0;margin:0 auto 14px;max-width:440px;text-align:left}
.invite li{padding:6px 0 6px 30px;position:relative;font-size:15px}
.invite li:before{content:"";position:absolute;left:4px;top:13px;width:14px;height:14px;border-radius:50%;background:var(--pin);box-shadow:0 0 0 4px #FFF1E6}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
// ═══ ★v21：街の絵（生成は起動時に1回）═══════════════════════════
function _rnd(seed) { let x = seed; return () => { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; }
function _bld(r, x, base, w, h, fill, win, lit) {
  let s = `<rect x="${x}" y="${base - h}" width="${w}" height="${h}" fill="${fill}"/>`;
  for (let yy = base - h + 8; yy < base - 10; yy += 12) {
    for (let xx = x + 6; xx < x + w - 8; xx += 11) {
      const on = r() < (lit ? 0.55 : 0.8);
      if (on) s += `<rect x="${xx}" y="${yy}" width="5" height="6" rx="1" fill="${lit && r() < 0.7 ? lit : win}"/>`;
    }
  }
  return s;
}
function makeScene({ w = 1200, h = 230, evening = false } = {}) {
  const r = _rnd(evening ? 97 : 42);
  const base = h - 34;             // 地面（線路の上）
  const C = evening
    ? { far: '#B58BA0', mid: '#7E6A8E', near: '#5E5173', win: '#8D7AA0', lit: '#FFE08A', mount: '#E9B7A7', tree: '#4E6B5E', roof: '#A0616E', wall: '#EAD6D8', plat: '#8C7C95', pole: '#5E5173', rail: '#4B4059' }
    : { far: '#CDE7F5', mid: '#A9D5EE', near: '#7FBEE3', win: '#E6F4FB', lit: null, mount: '#D7EAF4', tree: '#6FC39A', roof: '#F2A58A', wall: '#FFFFFF', plat: '#C3D2DC', pole: '#8FA7B8', rail: '#6B8396' };
  let s = `<svg class="scene" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">`;
  // 太陽 or 月、雲、鳥
  if (evening) s += `<circle cx="930" cy="70" r="34" fill="#FFD27A" opacity=".95"/><circle cx="930" cy="70" r="54" fill="#FFD27A" opacity=".25"/>`;
  else s += `<circle cx="1010" cy="52" r="30" fill="#FFD66B"/><circle cx="1010" cy="52" r="46" fill="#FFD66B" opacity=".25"/>
<g fill="#fff" opacity=".92"><ellipse cx="180" cy="46" rx="48" ry="14"/><ellipse cx="214" cy="37" rx="30" ry="14"/><ellipse cx="760" cy="34" rx="42" ry="12"/><ellipse cx="792" cy="27" rx="24" ry="11"/><ellipse cx="520" cy="60" rx="30" ry="9"/></g>
<g fill="none" stroke="#5B7A93" stroke-width="2" stroke-linecap="round"><path d="M600 40 q6 -6 12 0 q6 -6 12 0"/><path d="M640 52 q5 -5 10 0 q5 -5 10 0"/></g>`;
  // 遠くの山
  s += `<path d="M0 ${base - 60} C 150 ${base - 120}, 260 ${base - 110}, 380 ${base - 70} S 620 ${base - 130}, 760 ${base - 80} S 1020 ${base - 120}, 1200 ${base - 70} L 1200 ${base} L 0 ${base} Z" fill="${C.mount}"/>`;
  // 遠いビル・中くらいのビル
  for (let x = 0; x < w; ) { const bw = 40 + Math.floor(r() * 50), bh = 60 + Math.floor(r() * 80); s += _bld(r, x, base, bw, bh, C.far, C.win, evening ? C.lit : null); x += bw + 6 + Math.floor(r() * 18); }
  // 時計台（どこかの駅前にありそうな塔）
  s += `<rect x="1110" y="${base - 150}" width="26" height="150" fill="${C.mid}"/><polygon points="1104,${base - 150} 1123,${base - 178} 1142,${base - 150}" fill="${C.roof}"/><circle cx="1123" cy="${base - 128}" r="8" fill="${C.wall}"/><path d="M1123 ${base - 128} v-5 M1123 ${base - 128} h4" stroke="${C.near}" stroke-width="1.5"/>`;
  for (let x = 20; x < w; ) { const bw = 36 + Math.floor(r() * 44), bh = 40 + Math.floor(r() * 60); s += _bld(r, x, base, bw, bh, C.mid, C.win, evening ? C.lit : null); x += bw + 30 + Math.floor(r() * 60); }
  // 家と木
  for (let x = 30; x < w; x += 170 + Math.floor(r() * 80)) {
    const hw = 34 + Math.floor(r() * 12);
    s += `<rect x="${x}" y="${base - 26}" width="${hw}" height="26" fill="${C.wall}"/><polygon points="${x - 4},${base - 26} ${x + hw / 2},${base - 44} ${x + hw + 4},${base - 26}" fill="${C.roof}"/><rect x="${x + hw / 2 - 5}" y="${base - 16}" width="10" height="16" fill="${C.near}" opacity=".6"/>`;
    s += `<circle cx="${x + hw + 18}" cy="${base - 14}" r="14" fill="${C.tree}"/><circle cx="${x + hw + 30}" cy="${base - 10}" r="10" fill="${C.tree}" opacity=".85"/>`;
  }
  // ホーム（屋根・柱・駅名標）
  s += `<rect x="90" y="${base - 12}" width="470" height="12" fill="${C.plat}"/>`;
  s += `<rect x="110" y="${base - 58}" width="430" height="8" rx="3" fill="${C.near}"/>`;
  for (let x = 130; x <= 520; x += 130) s += `<rect x="${x}" y="${base - 50}" width="5" height="38" fill="${C.pole}"/>`;
  s += `<g transform="translate(250 ${base - 44})"><rect width="64" height="24" rx="3" fill="#fff" stroke="${C.pole}"/><rect y="15" width="64" height="4" fill="#F26B3A"/><rect x="18" y="5" width="28" height="6" rx="2" fill="#1F2A44" opacity=".75"/><rect x="30" y="24" width="4" height="8" fill="${C.pole}"/></g>`;
  // 架線柱と架線
  for (let x = 40; x < w; x += 190) s += `<rect x="${x}" y="${base - 66}" width="4" height="66" fill="${C.pole}"/><rect x="${x - 10}" y="${base - 66}" width="24" height="3" fill="${C.pole}"/>`;
  s += `<path d="M0 ${base - 60} H${w}" stroke="${C.pole}" stroke-width="1.2"/>`;
  // 電車（2両）
  const tx = evening ? 640 : 600, ty = base - 36;
  const car = (x) => {
    let c = `<rect x="${x}" y="${ty}" width="200" height="32" rx="10" fill="#F26B3A"/><rect x="${x}" y="${ty + 22}" width="200" height="4" fill="#C9512A"/>`;
    for (let i = 0; i < 6; i++) c += `<rect x="${x + 12 + i * 31}" y="${ty + 7}" width="22" height="11" rx="3" fill="${evening ? '#FFE9A8' : '#fff'}"/>`;
    c += `<path d="M${x + 70} ${ty} l10 -12 h20 l10 12" fill="none" stroke="${C.pole}" stroke-width="2"/>`;
    for (const wx of [24, 46, 154, 176]) c += `<circle cx="${x + wx}" cy="${ty + 32}" r="4" fill="${C.rail}"/>`;
    return c;
  };
  s += car(tx) + car(tx + 206);
  // 線路（まくらぎ）
  s += `<rect x="0" y="${base}" width="${w}" height="${h - base}" fill="${evening ? '#6E5F7E' : '#B6C7D3'}"/>`;
  for (let x = 0; x < w; x += 22) s += `<rect x="${x}" y="${base + 6}" width="12" height="6" fill="${evening ? '#58496A' : '#94A9B8'}"/>`;
  s += `<rect x="0" y="${base + 3}" width="${w}" height="3" fill="${C.rail}"/><rect x="0" y="${base + 13}" width="${w}" height="3" fill="${C.rail}"/>`;
  s += `</svg>`;
  return s;
}
// ★v30：街並みの絵は1ページ94KB（約8割）を占めていたので、別ファイル（/img/scene*.svg）にして
//   ブラウザに覚えさせる。中身は同じ絵（動きは無い＝<img> で出しても見た目は変わらない）。
function _svgFile(raw) {
  return raw.includes('xmlns=') ? raw : raw.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
}
function _svgImg(raw, src) {
  const cls = (raw.match(/<svg[^>]*class="([^"]+)"/) || [])[1] || 'scene';
  const vb = (raw.match(/viewBox="0 0 (\d+) (\d+)"/) || []);
  return `<img class="${cls}" src="${src}" alt="" aria-hidden="true" decoding="async"${vb[1] ? ` width="${vb[1]}" height="${vb[2]}"` : ''}>`;
}
const SKYLINE_RAW = makeScene();
const SKYLINE_SVG = _svgImg(SKYLINE_RAW, '/img/scene.svg');
const EVENING_RAW = makeScene({ evening: true, h: 200 });
const EVENING_SVG = _svgImg(EVENING_RAW, '/img/scene-evening.svg');
// 区切りの線路
const TRACK_SVG = `<svg class="track" viewBox="0 0 1200 18" preserveAspectRatio="none" aria-hidden="true"><rect y="3" width="1200" height="2.5" fill="#9BB2C2"/><rect y="12.5" width="1200" height="2.5" fill="#9BB2C2"/>${Array.from({ length: 60 }, (_, i) => `<rect x="${i * 20 + 4}" y="1" width="8" height="16" rx="1" fill="#C9D8E2"/>`).join('')}</svg>`;


const _pageCache = new Map();
const PAGE_TTL = 24 * 60 * 60 * 1000;

function renderStationPage(st, ua) {
  const sc = scoreOf(st.id);
  const t = textOf(st.id) || {};
  const yomi = STATION_YOMI[st.id] || '';
  const score = sc ? sc.score : 0;
  const rank = sc ? sc.rank : 'D';
  const rc = RANK_COLOR[rank] || '#888';
  const d = (sc && sc.details) || {};
  const idx = rankIndex();
  const feats = Array.isArray(t.features) ? t.features : [];
  const first = feats[0] || '';
  const rest = feats.slice(1);
  const about = aboutOf(st.id);   // ★v51：街の紹介文（無ければ ''）
  // ★v74：紹介文の書き出しと同じ話のひとことは、点数のとなりでは別のものにする
  const catchI = about && rest.length && first.slice(0, 5) === about.slice(0, 5) ? 1 : 0;
  const catchy = feats[catchI] || '';
  const rest2 = feats.filter((_, i) => i !== catchI && !(catchI && i === 0));
  const lines = st.lines || [];
  const year = yearNum(t.opened);
  const age = year ? (2026 - year) : 0;

  // ★v62：お店の種類の内訳（数え終えた駅だけ。押すと円グラフが開く）
  const subAll = subBreakdown(((scoresCache.stations || {})[st.id] || {}).r500_sub);
  const bars = ['飲食', '商業', '生活', '医療', 'ボーナス'].map((ax) => {
    const v = d[ax] || {}; const max = v.max || (ax === 'ボーナス' ? 50 : 100);
    const pts = v.pts || 0; const w = Math.max(2, Math.round(pts / max * 100));
    const cnt = (ax !== 'ボーナス' && v.count != null) ? `<span class="cnt">${v.count}${AXIS_UNIT[ax]}</span>` : '';
    const pie = ax !== 'ボーナス' && v.count ? pieHtml(ax, subAll[ax] || [], 500) : '';
    if (pie) return `<details class="axd"><summary><div class="bar"><div class="bl">${axisLabel(ax)}<small>内訳</small></div><div class="bt"><div class="bf" style="width:${w}%;background:${AXIS_COLOR[ax]}"></div></div><div class="bv">${pts}<small>/${max}</small>${cnt}</div></div></summary>${pie}</details>`;
    return `<div class="bar"><div class="bl">${axisLabel(ax)}</div><div class="bt"><div class="bf" style="width:${w}%;background:${AXIS_COLOR[ax]}"></div></div><div class="bv">${pts}<small>/${max}</small>${cnt}</div></div>`;
  }).join('');

  const bonusItems = ((d['ボーナス'] || {}).items || []).slice(0, 12);
  // ★v37：季節の楽しみ（特集に入っている名所）
  const seasonFeats = stationFeats(st.id);
  const featHtml = seasonFeats.length ? `<div class="block"><h2>季節の楽しみ</h2><div class="panel"><ul class="bonus">${seasonFeats.map(({ k, r, e }) => `<li><div><b>${esc(e.spot)}</b>${e.bus || e.best ? `<small>${[e.bus ? `🚌 ${esc(e.bus)}` : '', e.best ? `${k === 'hanabi' ? '開催' : '見頃'} ${esc(e.best)}` : ''].filter(Boolean).join('　')}</small>` : ''}</div><a class="fbtn" href="${featureUrl(k, r)}">${FEATURES[k].e} ${esc(FEATURES[k].t)}</a></li>`).join('')}</ul></div></div>` : '';
  const bonusHtml = bonusItems.length ? `<div class="block"><h2>近くの名所・施設</h2><div class="panel"><ul class="bonus">${bonusItems.map((b) => `<li>${esc(b.name)}<span>駅から${b.dist}m</span></li>`).join('')}</ul></div></div>` : '';

  const rAll = idx.all.m.get(st.id), rPref = idx.pref[st.pref] && idx.pref[st.pref].m.get(st.id);
  const place = (t, k, n, href, u) => k ? `<tr${href ? ' class="lk"' : ''}><th scope="row">${href ? `<a href="${href}">${esc(t)}</a>` : esc(t)}</th><td><b>${Number(k).toLocaleString()}</b><em>${u || '位'}${n ? `／${Number(n).toLocaleString()}駅` : ''}</em></td></tr>` : '';
  const lineRanks = lines.map((l) => idx.line[l] ? place(l, idx.line[l].m.get(st.id), idx.line[l].n, lineUrl(l)) : '').join('');
  const theme = lines.length && D.LINE_INFO[lines[0]] && D.LINE_INFO[lines[0]].c ? D.lineColor(lines[0]) : rc;
  const ar = D.around(st, STATIONS_BY_ID, 8);
  const townHtml = ar ? D.streetscape([ar.g], { title: `${st.name}と、となりの街`, sub: `${ar.l}の並び。横にすべらせて、気になる駅へ。`, color: D.lineColor(ar.l), me: st.id }) : '';
  const areaN0 = t.location ? (idx.areaCount[`${t.location}_${st.pref}`] || 0) : 0;
  // ★v92（採用①）：点数・順位・店の数を1文で。棒や札は、AIの読み取りで落ちてしまうため（紹介文には数字を入れない決まりは、そのまま）
  const _cntOf = (ax) => (d[ax] || {}).count;
  const _cnts = [['飲食', '飲食店が', '店'], ['商業', '買い物や遊びの店が', '店'], ['生活', '生活の施設が', '件'], ['医療', '医療の施設が', '件']].filter(([ax]) => _cntOf(ax)).map(([ax, t0, u]) => `${t0}${Number(_cntOf(ax)).toLocaleString()}${u}`);
  const _aRank = areaN0 >= 2 ? areaRankOf(st, t.location) : 0;
  const scoreLine = `<p class="note">街力は1,000点満点で${score}点（${esc(rank)}ランク）。全国${Number(idx.all.n).toLocaleString()}駅で${Number(rAll).toLocaleString()}位${_aRank ? `、${esc(t.location)}の${areaN0}駅で${_aRank}位` : ''}。${_cnts.length ? `駅から500m以内に、${_cnts.join('、')}。` : ''}</p>`;
  const rRid = ridersNum(t.riders) ? idx.riders.m.get(st.id) : null;
  const rOld = year && idx.old[st.pref] ? idx.old[st.pref].m.get(st.id) : null;

  const same = STATIONS.filter((o) => o.name === st.name && o.id !== st.id);
  const sameHtml = same.length ? `<div class="block"><h2>全国の同じ名前の駅</h2><p class="chips">${same.map((o) => `<a href="${stationUrl(o)}">${esc(o.name)}（${esc(o.pref)}）</a>`).join('')}</p></div>` : '';

  const near = nearbyOf(st);
  const nearHtml = D.rowList(near.map(([o, dm, l]) => {
    const s2 = scoreOf(o.id) || { score: 0, rank: 'D', details: {} };
    let win = '';
    for (const ax of ['飲食', '商業', '生活', '医療']) {
      const a = ((d[ax] || {}).pts || 0), b = (((s2.details || {})[ax] || {}).pts || 0);
      if (b > a * 1.15 && b - a >= 10) { win = `${st.name}より${ax}が多い`; break; }
    }
    return { href: stationUrl(o), left: `${(dm / 1000).toFixed(1)}<br>km`, name: o.name, sub: l ? D.splitLine(l)[1] : '', hook: _hook1(o) || win, rank: s2.rank, val: s2.score };
  }));

  // ★アプリのバッジ判定（badge_engine.dart）と同じ基準：
  //   路線制覇／エリア制覇（駅が5つ以上ある市区町村）／都道府県制覇／ランク制覇
  const areaN = t.location ? (idx.areaCount[`${t.location}_${st.pref}`] || 0) : 0;
  const badgeRows = [
    ...lines.map((l) => [`${esc(l)}の路線制覇`, idx.line[l] ? `全${idx.line[l].n}駅` : '']),
    ...(areaN >= 5 ? [[`${esc(t.location)}のエリア制覇`, `全${areaN}駅`]] : []),
    [`${esc(st.pref)}の制覇`, idx.pref[st.pref] ? `全${idx.pref[st.pref].n}駅` : ''],
    [`${esc(rank)}ランクの制覇`, ''],
  ];
  const badges = badgeRows.map(([a, b]) => `<li>${a}${b ? `<small>${b}</small>` : ''}</li>`).join('');
  const isIOS = /iPhone|iPad|iPod/i.test(ua || ''), isAnd = /Android/i.test(ua || '');
  const storeBtns = storeBadges(ua, 46);
  const topBtns = storeBadges(ua, 30);

  // ★v54：題名に読み（「○○ 読み方」の検索に、題名そのものが答える）
  // ★v72：点数より、その街だけのひとことを題名に。同じ名前の駅がほかにもあるときは県を前に出す
  const _paren = [yomi, same.length ? st.pref : ''].filter(Boolean).join('・');
  const title = `${ekiName(st.name)}${_paren ? `（${_paren}）` : ''}はどんな街？ ${first || `街力${score}点・${rank}ランク`}｜${same.length ? '' : `${st.pref}・`}街巡-まちめぐ-`;
  // ★v30：検索結果の2行は「その駅だけの一言」から（「街力」は初めての人には通じない）
  const foodN = (d['飲食'] || {}).count || 0;
  // ★v51：紹介文がある駅は、説明文の頭に紹介文の最初の1〜2文を使う（「どんな街」に言葉で答える）。
  //   数字（飲食店の数・街力）は後ろに残す。紹介文が無い駅は今までどおり。
  const aboutHead = about ? aboutLead(about, 72) : '';
  const desc = aboutHead
    ? `${ekiName(st.name)}${yomi ? `（${yomi}）` : ''}はどんな街？ ${aboutHead} 周り500mに飲食店${foodN}店、街力${score}点・${rank}ランク。`
    : first
    ? `${first}。${ekiName(st.name)}${yomi ? `（${yomi}）` : ''}の周り500mに飲食店${foodN}店、街力${score}点・${rank}ランクで全国${rAll}位。近くの駅との比較や名所も。`
    : `${ekiName(st.name)}${yomi ? `（${yomi}）` : ''}はどんな街？ 周り500mに飲食店${foodN}店、街力${score}点・${rank}ランクで全国${rAll}位。近くの駅との比較や名所も。`;
  const osm = `https://www.openstreetmap.org/export/embed.html?bbox=${st.lng - 0.012},${st.lat - 0.008},${st.lng + 0.012},${st.lat + 0.008}&layer=mapnik&marker=${st.lat},${st.lng}`;
  const ld = { '@context': 'https://schema.org', '@type': 'TrainStation', name: `${ekiName(st.name)}`, url: stationUrl(st), image: ogUrl(st), address: { '@type': 'PostalAddress', addressCountry: 'JP', addressRegion: st.pref, addressLocality: t.location || '' }, geo: { '@type': 'GeoCoordinates', latitude: st.lat, longitude: st.lng } };
  if (about) ld.description = about;   // ★v51
  if (t.location) ld.containedInPlace = { '@type': 'City', name: t.location };

  // ★v27：駅名標の左右＝アプリと同じ「路線の並び順」の前後の駅。データが無い駅だけ従来の「近い2駅」
  const sn = signNeighbors(st);
  // ★v46（SEO）：路線ごとの隣の駅（点数つき）。駅ページどうしのリンクを増やし、比べる中身を足す
  const _chip = (o) => {
    if (!o) return '<span class="nb-none">—</span>';
    const s2 = scoreOf(o.id); const r2 = s2 ? s2.rank : 'D';
    return `<a href="${stationUrl(o)}">${esc(o.name)}<small> ${s2 ? s2.score : 0}点 <span class="rk" style="background:${RANK_COLOR[r2] || '#888'}">${esc(r2)}</span></small></a>`;
  };
  const _nbAll = STATION_NEIGHBORS[st.id] || {};
  const lineNbRows = (st.lines || []).slice(0, 6).map((l) => {
    const v = _nbAll[l];
    if (typeof v !== 'string' || !v.includes('|')) return '';
    const [pn, nn] = v.split('|');
    const pv = findNeighbor(pn, l, st), nx = findNeighbor(nn, l, st);
    if (!pv && !nx) return '';
    const cell = (o, right) => { if (!o) return '<span class="no1">はしの駅</span>'; const q = scoreOf(o.id) || { score: 0, rank: 'D' }; return `<a class="${right ? 'r' : ''}" href="${stationUrl(o)}" style="--ar:${RANK_COLOR[q.rank] || '#A9B7C4'}"><b>${esc(o.name)}</b><small><span class="rk" style="background:${RANK_COLOR[q.rank] || '#888'}">${esc(q.rank)}</span>${q.score}点</small></a>`; };
    return `<li style="${D.themeVars(D.lineColor(l))}"><a class="lnh" href="${lineUrl(l)}">${esc(l)}</a><div>${cell(pv)}${cell(nx, 1)}</div></li>`;
  }).filter(Boolean);
  // 1路線だけの駅は、駅名標と街なみに同じことが出ているので省く
  const lineNbHtml = lineNbRows.length > 1 ? `<div class="block"><h2>路線ごとの、となりの駅</h2><ul class="lnb">${lineNbRows.join('')}</ul></div>` : '';
  const _city = t.location || '';
  let areaNearHtml = '';
  if (_city) {
    const ar = stationsOfArea(st.pref, _city).map((o) => [o, (scoreOf(o.id) || { score: 0 }).score]).sort((a, b) => b[1] - a[1]);
    const k = ar.findIndex(([o]) => o.id === st.id);
    if (ar.length >= 3 && k >= 0) {
      const win = ar.slice(Math.max(0, k - 3), k + 4).filter(([o]) => o.id !== st.id).slice(0, 6);
      if (win.length) areaNearHtml = `<div class="block"><h2>${esc(_city)}で街力が近い駅</h2><p class="chips">${win.map(([o]) => _chip(o)).join('')}</p><p class="note"><a href="${areaUrl(st.pref, _city)}">${esc(_city)}の駅ランキング（全${ar.length}駅）</a></p></div>`;
    }
  }
  const sameLine = near.filter(([, , l]) => l);
  const _side = (i) => {
    const o = sn ? (i ? sn.next : sn.prev) : (sameLine[i] || [])[0]; if (!o) return null;
    return { href: stationUrl(o), t: o.name, s: `となり ${(distM(st.lat, st.lng, o.lat, o.lng) / 1000).toFixed(1)}km` };
  };
  const moreHtml = D.nextCards(`${ekiName(st.name)}から、つぎの旅へ`, [
    ...(areaN0 >= 2 && guides.area[`${t.location}_${st.pref}`] ? [D.areaCard({ city: t.location, pref: st.pref, n: areaN0 }, 'この街をもっと')] : []),
    ...lines.filter((l) => guides.line[l]).map((l) => ({ ...D.lineCard(l), tag: idx.line[l] ? `全${idx.line[l].n}駅` : '' }))]);
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${stationUrl(st)}">
<link rel="icon" type="image/png" href="/logo192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="article"><meta property="og:url" content="${stationUrl(st)}">
${Resvg ? `<meta property="og:image" content="${ogUrl(st)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${ogUrl(st)}">` : '<meta name="twitter:card" content="summary">'}
<meta property="og:site_name" content="街巡-まちめぐ-">
<script type="application/ld+json">${JSON.stringify(ld)}</script>${regionMemo(regionOfPref(st.pref))}${gaHead()}
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: '街巡-まちめぐ-', item: `${SITE}/` },
  { '@type': 'ListItem', position: 2, name: st.pref, item: prefUrl(st.pref) },
  ...(areaN0 >= 2 ? [{ '@type': 'ListItem', position: 3, name: t.location, item: areaUrl(st.pref, t.location) }] : []),
  { '@type': 'ListItem', position: areaN0 >= 2 ? 4 : 3, name: `${ekiName(st.name)}`, item: stationUrl(st) }] })}</script>${updLd(stationUrl(st), title)}
${FONT_LINKS}
<style>${SITE_CSS}
.panel{background:var(--paper);border-radius:18px;padding:16px 18px}
.score{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 10px}
.score .num{font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:66px;line-height:1;color:${rc}}
.score .pt{font-weight:700}
.score .rank{font-family:"Zen Maru Gothic",sans-serif;font-weight:900;font-size:22px;color:${rank === 'B' ? '#3A2C00' : '#fff'};background:${rc};border-radius:10px;padding:0 12px;align-self:center}
.nbl{list-style:none;margin:0;padding:0}
.nbl li{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;padding:9px 0;border-bottom:1px solid var(--line)}
.nbl li:first-child{padding-top:0}.nbl li:last-child{border-bottom:0;padding-bottom:0}
.nbl .nb-line{font-size:13px;font-weight:700;white-space:nowrap}
.nbl .nb-row{display:flex;flex-wrap:wrap;align-items:center;gap:3px 5px;min-width:0;font-size:15px}
.nbl .nb-row>a,.nbl .nb-row>b{white-space:nowrap}
.nbl .nb-row small{font-size:12px}
.nbl .nb-row .rk{margin-right:0;min-width:20px;font-size:11px;padding:0 3px}
.nbl .nb-arrow{opacity:.55}.nbl .nb-none{opacity:.5}
@media(max-width:480px){.nbl .nb-row{font-size:13.5px;gap:3px}.nbl .nb-row small{font-size:11px}.nbl .nb-row .rk{min-width:17px;font-size:10px;padding:0 2px}}
.leadq{font-family:"Zen Maru Gothic",sans-serif;font-weight:700;font-size:20px;line-height:1.6;margin:16px 0 0;padding:2px 0 2px 14px;border-left:5px solid var(--sun)}
h1.q{font-size:18px;font-weight:700;margin:0 0 10px;color:var(--sub)}
.bar{display:grid;grid-template-columns:70px 1fr 104px;align-items:center;gap:10px;margin:10px 0;font-size:15px}
.bt{background:#EAF1F5;border-radius:99px;height:12px;overflow:hidden}.bf{height:100%;border-radius:99px}
.bv{text-align:right;font-weight:700;line-height:1.3}.bv small{color:var(--sub);font-weight:400}.cnt{display:block;color:var(--sub);font-size:12px;font-weight:400}
.axd summary{list-style:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.axd summary::-webkit-details-marker{display:none}
.axd .bl small{display:block;width:fit-content;margin-top:3px;font-size:10.5px;font-weight:700;color:var(--sub);border:1px solid var(--line);border-radius:99px;padding:0 7px;line-height:1.6}
.axd .bl small:after{content:" ▾"}.axd[open] .bl small:after{content:" ▴"}
.pie{display:flex;gap:16px;align-items:center;margin:2px 0 4px;padding:12px 14px;background:#F6FAFC;border-radius:16px;animation:pz .35s cubic-bezier(.2,.9,.3,1.2)}
.pie .pc{width:118px;height:118px;border-radius:50%;flex:none;box-shadow:0 2px 8px rgba(30,60,90,.12)}
.panel .pie ul{list-style:none;margin:0;padding:0;font-size:13.5px;flex:1;min-width:0}
.panel .pie li{display:flex;align-items:center;gap:7px;padding:3px 0;border:0}
.pie li i{width:10px;height:10px;border-radius:3px;flex:none}.pie li b{margin-left:auto;padding-left:6px;font-variant-numeric:tabular-nums}
.pnote{margin:0 0 12px;font-size:11.5px;color:var(--sub);text-align:right}
@keyframes pz{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:none}}
@media(max-width:560px){.pie{flex-direction:column;gap:12px;padding:14px 16px}.pie .pc{width:132px;height:132px}.panel .pie ul{width:100%;font-size:14px}.panel .pie li{padding:4px 0}}
.panel ul{list-style:none;margin:0;padding:0}.panel li{padding:10px 0;border-bottom:1px solid var(--line)}.panel li:last-child{border:0}
.about{margin:0;font-size:15.5px;line-height:1.95}.about.wf{padding-bottom:14px;margin-bottom:2px;border-bottom:1px solid var(--line)}
.feats li{padding-left:24px;position:relative}.feats li:before{content:"";position:absolute;left:2px;top:19px;width:12px;height:12px;border-radius:50%;background:var(--pin)}
.bonus li span,.rks li b{float:right;color:var(--sub);font-weight:400;margin-left:8px}.rks li b{color:var(--ink);font-weight:700}
.info{display:grid;grid-template-columns:1fr 1fr;gap:10px}.info tr{display:block;border-radius:12px;padding:10px 12px;line-height:1.5}.info th{color:var(--sub);font-size:12px}
table{width:100%;border-collapse:collapse;font-size:15px}td{padding:10px 4px;border-bottom:1px solid var(--line);vertical-align:top}tr:last-child td{border:0}td small{display:block;color:var(--sub);font-size:12px}
h2 .me{float:right;font-size:13px;font-weight:700;color:var(--ink);font-family:"Noto Sans JP",sans-serif;margin-top:4px}
.map{width:100%;height:260px;border:0;border-radius:14px;display:block}
${FLOAT_CSS}${D.CSS}
</style></head><body style="${D.themeVars(theme)}">
<header class="skyhead"><div class="top"><a class="brand" href="${SITE}/"><img src="/logo192.png" alt=""><span><b>街巡-まちめぐ-</b><span>駅で5分、カードを集める散歩アプリ</span></span></a>${HEAD_SEARCH}<span class="tb">${ABOUT_BTN}${topBtns}</span></div>
<div class="sgw">${D.sign({ over: yomi, name: st.name, under: `${st.pref}${t.location || ''}の駅`, colors: lines.map(D.lineColor), left: _side(0), right: _side(1) })}</div></header>
<main><article>
<p class="crumbs"><a href="/">街巡-まちめぐ-</a> › <a href="${prefUrl(st.pref)}">${esc(st.pref)}</a>${areaN0 >= 2 ? ` › <a href="${areaUrl(st.pref, t.location)}">${esc(t.location)}</a>` : ''} › ${esc(ekiName(st.name))}</p>
<div class="scb"><div class="n"><span class="rkbig" style="background:${rc}">${esc(rank)}ランク</span><b style="color:${rc}">${score}</b><small>街力／1,000点</small></div>${catchy ? `<p class="phr">${D.phr(catchy)}</p>` : ''}</div>
${about ? D.story({ key: `s${st.id}`, title: `${ekiName(st.name)}はどんな街？`, text: about, stations: near.map(([o]) => o), skip: [st.name], extra: rest2.length ? `<ul class="feats">${rest2.map((f) => `<li class="phr">${D.phr(f)}</li>`).join('')}</ul>` : '' }) : rest2.length ? `<div class="block"><h2>${esc(ekiName(st.name))}はどんな街？</h2><div class="panel"><ul class="feats">${rest2.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div></div>` : ''}
${townHtml}
<div class="block"><h2>街力の内訳</h2>${scoreLine}<div class="panel">${bars}</div>${DATA_SRC_HTML}</div>
<div class="block"><h2>順位</h2><table class="plc"><tbody>${place('全国', rAll, idx.all.n)}${place(st.pref, rPref, idx.pref[st.pref] && idx.pref[st.pref].n, prefUrl(st.pref))}${areaN0 >= 2 ? place(t.location, areaRankOf(st, t.location), areaN0, areaUrl(st.pref, t.location)) : ''}${lineRanks}${place('利用者数（全国）', rRid)}${place(`${st.pref}で古い駅`, rOld, 0, '', '番目')}</tbody></table></div>
<div class="block"><h2>基本情報</h2><table class="info"><tbody>
<tr><th scope="row">開業</th><td>${esc(t.opened || '-')}${age >= 100 ? '（開業100年以上）' : age ? `（${age}年）` : ''}</td></tr>
<tr><th scope="row">1日の利用者</th><td>${esc(t.riders || '-')}</td></tr>
<tr style="grid-column:1/-1"><th scope="row">所在地</th><td>${esc(st.pref)}${esc(t.location || '')}</td></tr>
<tr class="ln"><th scope="row">路線</th><td>${lines.map((l) => `<a href="${lineUrl(l)}"><i style="background:${D.lineColor(l)}"></i>${esc(l)}</a>`).join(' ') || '-'}</td></tr>
</tbody></table></div>
${bonusHtml}${featHtml}
${lineNbHtml}
${areaNearHtml}
<div class="block"><h2>近くの駅</h2><p class="note">${esc(ekiName(st.name))}は${score}点。くらべてみて。</p>${nearHtml}</div>
${moreHtml}
${sameHtml}
<div class="block"><h2>この駅で進むバッジ</h2><ul class="bdg">${badges}</ul></div>
<div class="block"><h2>地図</h2><iframe class="map" loading="lazy" src="${osm}" title="${esc(ekiName(st.name))}の地図"></iframe></div>
<div class="block invite" id="app"><img class="icon" src="/logo192.png" alt="街巡-まちめぐ- のアイコン"><h2>街巡-まちめぐ-</h2>
<p class="pitch">全国8,981駅のチェックイン型・街歩きアプリ（無料）</p>
<ul><li>${esc(ekiName(st.name))}から500m以内で5分立ち止まると、この駅のカードが1枚</li><li>季節と時間帯でカードの色が変わる。同じ駅でも別の1枚に</li><li>路線や街を制覇して、バッジを集める</li></ul>
${storeBtns}${MORE_LINK}${EVENING_SVG}</div>
${updHtml(stationUrl(st))}
<footer>${SNS_HTML}街力は OpenStreetMap／Overture Maps のデータから計算しています（${esc(scoresCache.version || '')}）。駅名標のとなりの駅は HeartRails Express のデータを加工して作成。<br><a href="/">トップ</a><a href="/ranking">ランキング</a><a href="/feature/${seasonKey()}">季節の特集</a><a href="/privacy.html">プライバシーポリシー</a><a href="/terms.html">利用規約</a><a href="/about">運営者について</a><br>© 街巡-まちめぐ-製作委員会</footer>
</article></main>${floatUi((isIOS || isAnd) ? `<div class="appbar" id="appbar" role="complementary" aria-label="アプリの案内"><div class="t"><b>${esc(ekiName(st.name))}のカードを、アプリで</b><span>5分立ち止まると1枚・無料・<a href="${SITE}/">くわしく</a></span></div>${storeBadges(ua, 40)}<button type="button" class="x" aria-label="閉じる">×</button></div>` : '')}</body></html>`;
}


// ═══════════════════════════════════════════════════════════════
// ★v19：駅ページのシェア画像（OGP） /og/station/県/駅名.png（1200×630）
//   ・XやLINEに駅ページのURLを貼ったとき、この画像が大きく出る
//   ・描画は @resvg/resvg-js、字は M PLUS Rounded 1c ExtraBold（リポジトリ直下に置く）
//   ・★ライブラリかフォントが無ければ画像を出さないだけ（ページは今までどおり）
// ═══════════════════════════════════════════════════════════════
const OG_FONT = path.join(__dirname, 'MPLUSRounded1c-ExtraBold.ttf');
let Resvg = null;
try {
  if (fs.existsSync(OG_FONT)) { Resvg = require('@resvg/resvg-js').Resvg; console.log('[v19] シェア画像：有効'); }
  else console.warn('[v19] フォントが無いのでシェア画像は出さない');
} catch (e) { console.warn('[v19] @resvg/resvg-js が無いのでシェア画像は出さない:', e.message); }
const AX = [['飲食','#F0506E',350],['商業','#8B6CF0',350],['生活','#3B9BF0',150],['医療','#F08A30',100],['ボーナス','#D4A020',50]];
function ogSvg({ name, pref, yomi, score, rank, lead, details }) {
  const rc = RANK_COLOR[rank] || '#888';
  const nameSize = Math.max(34, Math.min(128, Math.floor(640 / (name.length + 0.5))));
  const bars = AX.map(([ax, col, max], i) => {
    const v = (details[ax] || {}).pts || 0; const w = Math.max(4, Math.round(v / max * 300));
    const y = 250 + i * 50;
    return `<text x="780" y="${y + 18}" font-size="24" fill="#9AB4D0">${axisLabel(ax)}</text>
<rect x="890" y="${y}" width="250" height="20" rx="10" fill="#1B2C46"/><rect x="890" y="${y}" width="${Math.min(250, w * 250 / 300)}" height="20" rx="10" fill="${col}"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1B2C46"/><stop offset="1" stop-color="#0E1626"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<rect x="24" y="24" width="1152" height="582" rx="36" fill="none" stroke="${rc}" stroke-width="8"/>
<text x="80" y="110" font-size="30" fill="#9AB4D0" letter-spacing="4">${esc(yomi)}</text>
<text x="76" y="${110 + nameSize + 4}" font-size="${nameSize}" fill="#FFFFFF">${esc(name)}<tspan font-size="${Math.round(nameSize * 0.45)}" fill="#9AB4D0">駅</tspan></text>
<text x="80" y="${Math.max(150 + nameSize + 20, 250)}" font-size="28" fill="#9AB4D0">${esc(pref)}</text>
<text x="76" y="${380 + 60}" font-size="150" fill="${rc}">${score}</text>
<text x="${84 + String(score).length * 96}" y="440" font-size="34" fill="#FFFFFF">点</text>
<rect x="${134 + String(score).length * 96}" y="372" width="76" height="76" rx="16" fill="${rc}"/>
<text x="${172 + String(score).length * 96}" y="432" font-size="54" fill="#FFFFFF" text-anchor="middle">${esc(rank)}</text>
<text x="80" y="520" font-size="34" fill="#FFFFFF">${esc(lead)}</text>
<text x="780" y="220" font-size="26" fill="#FFFFFF">街力の内訳</text>
${bars}
<text x="80" y="580" font-size="30" fill="#FF9D4D">街巡-まちめぐ-</text>
<text x="310" y="580" font-size="24" fill="#9AB4D0">駅で5分、カードを集める散歩アプリ。全国8,981駅</text>
</svg>`;
}

function ogUrl(st) { return `${SITE}/og/station/${encodeURIComponent(st.pref)}/${encodeURIComponent(st.name)}.png`; }
const _ogCache = new Map();
app.get('/og/station/:pref/:file', pageLimiter, (req, res) => {
  try {
    if (!Resvg) return res.status(404).end();
    const name = String(req.params.file || '').replace(/\.png$/, '');
    const st = STATIONS_BY_ID.get(`${name}_${req.params.pref}`);
    if (!st) return res.status(404).end();
    const key = `${st.id}|${scoresCache.builtAt}|${stationText.version}`;
    let png = _ogCache.get(key);
    if (!png) {
      const sc = scoreOf(st.id) || { score: 0, rank: 'D', details: {} };
      const t = textOf(st.id) || {};
      const svg = ogSvg({ name: st.name, pref: `${st.pref}${t.location ? '・' + t.location : ''}`, yomi: STATION_YOMI[st.id] || '',
        score: sc.score, rank: sc.rank, lead: (Array.isArray(t.features) && t.features[0]) || '', details: sc.details || {} });
      png = new Resvg(svg, { font: { fontFiles: [OG_FONT], loadSystemFonts: false, defaultFontFamily: 'M PLUS Rounded 1c' }, fitTo: { mode: 'width', value: 1200 } }).render().asPng();
      if (_ogCache.size > 300) _ogCache.clear();
      _ogCache.set(key, png);
    }
    res.set('Content-Type', 'image/png'); res.set('Cache-Control', 'public, max-age=604800');
    res.send(png);
  } catch (e) { console.error('[v19] シェア画像失敗:', e.message); res.status(500).end(); }
});

// ★v57：改名・県の付け替えをした駅（旧ID → 新ID）。旧URLを新しい駅ページへ301で転送する
const MOVED_STATIONS = {
  '川村_熊本県': '相良十島_熊本県',
  '東多良木_熊本県': '多良木青蓮寺_熊本県',
  '大阪空港_兵庫県': '大阪空港_大阪府',
};
app.use('/station', pageLimiter);
app.use('/app/station', pageLimiter);
// ★v58：Android アプリ用の入口。/station/ は App Link でアプリに戻されてしまうため（上の説明）
function appStationUrl(st) { return `${SITE}/app/station/${encodeURIComponent(st.pref)}/${encodeURIComponent(st.name)}`; }
function toAppStationLinks(html) {
  // <a> の駅リンクだけ書き換える（canonical・og:url・構造化データは /station/ のまま）
  return html.replace(/(<a\b[^>]*?\shref=")https:\/\/machimegu\.com\/station\//g, '$1https://machimegu.com/app/station/');
}
app.get('/station/:pref/:name', (req, res) => serveStationPage(req, res, false));
app.get('/app/station/:pref/:name', (req, res) => serveStationPage(req, res, true));
function serveStationPage(req, res, viaApp) {
  const urlOf = viaApp ? appStationUrl : stationUrl;
  if (viaApp) res.set('X-Robots-Tag', 'noindex');
  try {
    const id = `${req.params.name}_${req.params.pref}`;
    const st = STATIONS_BY_ID.get(id);
    if (!st) {
      // ★v37：「◯◯駅」のような駅付きは、あれば本当の駅へ転送
      // ★v57：改名・県の付け替えをした駅は、旧URLから新しい駅ページへ転送
      const moved = MOVED_STATIONS[id];
      if (moved && STATIONS_BY_ID.get(moved)) return res.redirect(301, urlOf(STATIONS_BY_ID.get(moved)));
      const nm = String(req.params.name || '').replace(/駅$/, '');
      const alt = STATIONS_BY_ID.get(`${nm}_${req.params.pref}`);
      if (alt) return res.redirect(301, urlOf(alt));
      return res.status(404).send(stationNotFound(nm, req.params.pref, req.get('user-agent') || ''));
    }
    const ua = req.get('user-agent') || '';
    const dev = /iPhone|iPad|iPod/i.test(ua) ? 'i' : /Android/i.test(ua) ? 'a' : 'p';
    const key = `${id}|${dev}${viaApp ? '|app' : ''}`;
    const hit = _pageCache.get(key);
    if (hit && hit.builtAt === scoresCache.builtAt && hit.tv === stationText.version && Date.now() - hit.t < PAGE_TTL) {
      res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'public, no-cache');
      return res.send(hit.html);
    }
    const html = viaApp ? toAppStationLinks(renderStationPage(st, ua)) : renderStationPage(st, ua);
    if (_pageCache.size > 3000) _pageCache.clear();
    _pageCache.set(key, { html, t: Date.now(), builtAt: scoresCache.builtAt, tv: stationText.version });
    res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'public, no-cache');
    res.send(html);
  } catch (e) {
    console.error('[v15] 駅ページ失敗:', e.message);
    res.status(500).send('<!doctype html><meta charset="utf-8"><p>ただいま表示できません。</p>');
  }
}

// ★v37：駅が見つからないときの案内（似た名前の駅の候補＋検索欄）
function stationNotFound(name, pref, ua) {
  const q = String(name || '').trim();
  let cand = [];
  if (q) {
    const head = q.slice(0, 2);
    cand = STATIONS.filter((o) => o.name.includes(q) || q.includes(o.name) || (head.length === 2 && o.name.startsWith(head)))
      .sort((a, b) => (b.pref === pref) - (a.pref === pref) || a.name.length - b.name.length).slice(0, 12);
  }
  const list = cand.length ? `<p>もしかして：</p><p class="chips">${cand.map((o) => `<a href="${stationUrl(o)}">${esc(o.name)}（${esc(o.pref)}）</a>`).join('')}</p>` : '';
  const body = D.lost(`「${q}」駅は見つかりませんでした`, 'ひらがなや、名前の一部でも探せます。', q) + (list ? `<section><h2>もしかして、この駅？</h2>${list}</section>` : '');
  return pageShell('駅が見つかりませんでした｜街巡-まちめぐ-', '', body, '', '', ua, '<meta name="robots" content="noindex">');
}

let _sitemap = { t: 0, xml: '' };
// ★v30：サイトマップは「索引」＋「共通ページ」＋「県ごとの駅ページ（47枚）」に分けた。
//   Search Console で、どの県の駅ページがまだ登録されていないかが見えるようになる。
//   更新日（lastmod）は、街力の再計算日と駅コメントの版のうち新しい方。
function siteLastmod() {
  const b = scoresCache.builtAt ? new Date(scoresCache.builtAt + 9 * 3600 * 1000).toISOString().slice(0, 10) : '';
  const tv = /^\d{4}-\d{2}-\d{2}/.test(String(stationText.version || '')) ? String(stationText.version).slice(0, 10) : '';
  const tpl = '2026-09-30'; // ★v46：ページの作りを変えた日（作りを変えたら更新する）
  return [b, tv, tpl].filter(Boolean).sort().pop() || new Date().toISOString().slice(0, 10);
}
function _smUrl(loc, lm) { return `<url><loc>${loc}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ''}</url>`; }
function _smSend(res, body) {
  res.set('Content-Type', 'application/xml; charset=utf-8');
  res.set('Cache-Control', 'public, max-age=3600');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>${body}`);
}
// ★v41：アップデート履歴（HPとアプリの両方が読む）
// ★v68：年間チャート（year_top_YYYY.json）。ファイルを置き換えたら次の読み込みから反映（10分だけ覚える）
const _yearTop = new Map();
function yearTopOf(y) {
  const c = _yearTop.get(y);
  if (c && Date.now() - c.at < 10 * 60 * 1000) return c.d;
  let d = null;
  try {
    const j = JSON.parse(fs.readFileSync(path.join(__dirname, `year_top_${y}.json`), 'utf8'));
    if (j && Array.isArray(j.rows) && j.rows.length) {
      d = { ok: true, year: +j.year || y, by: j.by === 'people' ? 'people' : 'count', until: String(j.until || ''), from: String(j.from || ''), minPeople: +j.minPeople || 5,
        rows: j.rows.filter((r) => r && typeof r.key === 'string').map((r) => ({ rank: +r.rank, key: r.key, people: +r.people, count: +r.count })) };
    }
  } catch (_) { d = null; }
  _yearTop.set(y, { at: Date.now(), d });
  return d;
}
app.get('/api/year-top', (req, res) => {
  const y = Math.min(2100, Math.max(2026, parseInt(String(req.query.y || '2026'), 10) || 2026));
  res.set('Cache-Control', 'public, max-age=600');
  res.json(yearTopOf(y) || { ok: false, year: y });
});
app.get('/api/updates', (req, res) => {
  res.set('Cache-Control', 'public, max-age=600');
  res.json(visibleUpdates() || { items: [] });
});
// ★v72：ページごとの更新日。中身の指紋（sha1）を控えておき、変わったページだけ今日の日付にする。
//   PAGE_VER … ページの作りを変えたら数字を上げる（その種類のページは全部、新しい日になる）
const PAGE_DATES_FILE = path.join(CACHE_DIR, 'page_dates.json');
const PAGE_VER = { station: 3, line: 3, area: 3, pref: 3, ranking: 3, feature: 2, page: 1 };
let _pd = null, _pdKey = '';
const _sha = (v) => require('crypto').createHash('sha1').update(JSON.stringify(v)).digest('base64').slice(0, 12);
function _areasForMap() {
  return [...new Set(STATIONS.map((st) => { const c = (textOf(st.id) || {}).location; return c ? `${st.pref}\t${c}` : ''; }).filter(Boolean))]
    .map((k) => k.split('\t')).filter(([p, c]) => stationsOfArea(p, c).length >= 2);
}
function pageDates() {
  const today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
  const key = [scoresCache.builtAt, stationText.version, stationAbout.version, guides.version, (visibleUpdates() || { items: [] }).items.length, today].join('|');
  if (_pd && _pdKey === key) return _pd;
  let old = {}; let first = false;
  try { old = JSON.parse(fs.readFileSync(PAGE_DATES_FILE, 'utf8')); } catch (_) { first = true; }
  const base = siteLastmod(); const out = {};
  // fresh … はじめて控えるとき、今回の版で中身が変わったページだけ今日にする
  const put = (url, kind, v, fresh) => { const h = _sha([PAGE_VER[kind], v]); const o = old[url]; out[url] = o && o[0] === h ? o : [h, first && !fresh ? base : today]; };
  const row = (st) => { const c = scoreOf(st.id) || {}; return [st.name, c.score, c.rank, ((textOf(st.id) || {}).features || [])[0]]; };
  STATIONS.forEach((st) => put(stationUrl(st), 'station', [(scoreOf(st.id) || {}).score, textOf(st.id), aboutOf(st.id), st.lines], true));
  const byLine = {}; STATIONS.forEach((st) => (st.lines || []).forEach((l) => { (byLine[l] = byLine[l] || []).push(st); }));
  Object.entries(byLine).forEach(([l, a]) => put(lineUrl(l), 'line', [guides.line[l], a.map(row)], !!guides.line[l]));
  _areasForMap().forEach(([p, c]) => { const g = guides.area[`${c}_${p}`]; put(areaUrl(p, c), 'area', [g, stationsOfArea(p, c).map(row)], !!g); });
  PREFS.forEach((p) => put(prefUrl(p), 'pref', [guides.pref[p], ...STATIONS.filter((st) => st.pref === p).map(row)]));
  Object.keys(RANKINGS).forEach((k) => put(rankingUrl(k), 'ranking', rankingRows(k).slice(0, 100).map((x) => [x[0].id, x[1]])));
  Object.keys(FEATURES).forEach((k) => [null, ...REGIONS.map((r) => r.k)].forEach((r) => { const rows = featureRows(k, r); if (rows.length) put(featureUrl(k, r), 'feature', rows.map((x) => [x[0].id, x[2], x[3]])); }));
  put(`${SITE}/`, 'page', (visibleUpdates() || { items: [] }).items.map((x) => x.v || x.version || x.d)); put(`${SITE}/ranking`, 'page', 'ranking'); put(`${SITE}/about`, 'page', 'about');
  try { fs.writeFileSync(PAGE_DATES_FILE + '.tmp', JSON.stringify(out)); fs.renameSync(PAGE_DATES_FILE + '.tmp', PAGE_DATES_FILE); } catch (e) { console.warn('[v72] 更新日を控えられない:', e.message); }
  _pd = out; _pdKey = key;
  return out;
}
// ★v92（ともき 2026-12-29 採用⑦）：各ページに更新日を出す。サイトマップと同じ「中身が変わった日」（作りを変えただけでは動かさない）
function updOf(url) { try { return (pageDates()[url] || [])[1] || ''; } catch (e) { console.warn('[v92] 更新日:', e.message); return ''; } }
function updHtml(url) { const d = url && updOf(url); if (!d) return ''; const [y, m, k] = d.split('-').map(Number); return `<p class="upd">このページの更新日：${y}年${m}月${k}日</p>`; }
function updLd(url, name) {
  const d = url && updOf(url); if (!d) return '';
  const org = { '@type': 'Organization', name: '街巡-まちめぐ-', url: `${SITE}/` };
  return `<meta property="article:modified_time" content="${d}"><script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', url, name, inLanguage: 'ja', dateModified: d, isPartOf: { '@type': 'WebSite', name: '街巡-まちめぐ-', url: `${SITE}/` }, author: org, publisher: org }).replace(/</g, '\\u003c')}</script>`;
}
// ★v92（採用①）：一覧の頭に、上位3駅を文で。表を読まない相手にも答えが届くように
function topLine(rows) {   // rows = [[駅, '982点'], …]
  if (rows.length < 3) return '';
  return `<p class="note">${rows.slice(0, 3).map(([st, v], i) => `${i + 1}位は${esc(ekiName(st.name))}<span class="nw">（${esc(v)}）</span>`).join('、')}。</p>`;
}
const _smCore = (pd) => Object.keys(pd).filter((u) => !u.startsWith(`${SITE}/station/`));
const _smPref = (p) => STATIONS.filter((st) => st.pref === p).map((st) => stationUrl(st));
const _smBody = (pd, us) => `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${us.map((u) => _smUrl(u, (pd[u] || [])[1])).join('')}</urlset>`;
const _smMax = (pd, us) => us.map((u) => (pd[u] || [])[1] || '').sort().pop();
app.get('/sitemap.xml', (req, res) => {
  try {
    const pd = pageDates();
    const items = [[`${SITE}/sitemap-core.xml`, _smMax(pd, _smCore(pd))], ...PREFS.map((p, i) => [`${SITE}/sitemap-pref-${i + 1}.xml`, _smMax(pd, _smPref(p))])];
    _smSend(res, `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${items.map(([u, lm]) => `<sitemap><loc>${u}</loc><lastmod>${lm}</lastmod></sitemap>`).join('')}</sitemapindex>`);
  } catch (e) { console.error('[v72] サイトマップ失敗:', e.message); res.status(500).end(); }
});
app.get('/sitemap-core.xml', (req, res) => {
  try { const pd = pageDates(); _smSend(res, _smBody(pd, _smCore(pd))); } catch (e) { console.error('[v72] サイトマップ失敗:', e.message); res.status(500).end(); }
});
app.get('/sitemap-pref-:n.xml', (req, res) => {
  try {
    const p = PREFS[Number(req.params.n) - 1];
    if (!p) return res.status(404).end();
    const pd = pageDates(); _smSend(res, _smBody(pd, _smPref(p)));
  } catch (e) { console.error('[v72] サイトマップ失敗:', e.message); res.status(500).end(); }
});
// ★v30：街並みの絵（1日覚えさせる。絵を変えたらファイル名に版を付けて出し直す）
app.get('/img/scene.svg', (req, res) => { res.set('Content-Type', 'image/svg+xml'); res.set('Cache-Control', 'public, max-age=86400'); res.send(_svgFile(SKYLINE_RAW)); });
app.get('/img/scene-evening.svg', (req, res) => { res.set('Content-Type', 'image/svg+xml'); res.set('Cache-Control', 'public, max-age=86400'); res.send(_svgFile(EVENING_RAW)); });


// ═══════════════════════════════════════════════════════════════
// ★v16：トップ（/）＝アプリの公式紹介ページ ／ /search?q=駅名
// ═══════════════════════════════════════════════════════════════
const PREFS = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];

const NB_CSS = `.nb{list-style:none;margin:0;padding:0}.nb li{padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)}.nb li:last-child{border-bottom:0}.nb-line{display:inline-block;font-size:12px;margin-bottom:4px}.nb-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.nb-row small{color:var(--sub,#9ab)}.nb-arrow{opacity:.6}.nb-none{opacity:.5}.nb-me{padding:2px 8px;border-radius:8px;background:rgba(255,255,255,.08)}`;
// ★v72：画面のパンくず（class="crumbs"）を読んで、同じものを構造化データにする
//   県が2つ以上並ぶ段（路線ページ）は1つに決められないので飛ばす。
function crumbsLd(body, canonical) {
  const m = /<p class="crumbs"[^>]*>([\s\S]*?)<\/p>/.exec(String(body || ''));
  if (!m || !canonical) return '';
  const plain = (x) => x.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
  const segs = m[1].split(' › '); const items = [];
  segs.forEach((g, i) => {
    const as = [...g.matchAll(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    if (i === segs.length - 1) items.push([plain(g), canonical]);
    else if (as.length === 1) items.push([plain(as[0][2]), as[0][1].startsWith('/') ? SITE + as[0][1] : as[0][1]]);
  });
  if (items.length < 2 || items.some(([n]) => !n)) return '';
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }).replace(/</g, '\\u003c')}</script>`;
}
function pageShell(title, desc, body, canonical, hero, ua, extraHead, opts) {
  // ★v27：opts.noFooterSns … 本文に X・インスタのボタンがあるページ（トップ）はフッターに出さない
  const o = opts || {};
  const top = `<div class="top"><a class="brand" href="${SITE}/"><img src="/logo192.png" alt=""><span><b>街巡-まちめぐ-</b><span>駅で5分、カードを集める散歩アプリ</span></span></a>${HEAD_SEARCH}<span class="tb">${canonical && canonical !== `${SITE}/` ? ABOUT_BTN : ''}${ua != null ? storeBadges(ua, 30) : ''}</span></div>`;
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
<link rel="icon" type="image/png" href="/logo192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${String(extraHead || '').includes('twitter:card') ? '' : '<meta name="twitter:card" content="summary">'}<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE}/logo512.png"><meta property="og:type" content="website"><meta property="og:site_name" content="街巡-まちめぐ-">
${extraHead || ''}${crumbsLd(body, canonical)}${updLd(canonical, title)}${gaHead()}
${FONT_LINKS}
<style>${NB_CSS}${SITE_CSS}
main>article>section{margin:30px 0}
.today h2 small{font-size:14px;color:var(--sub);font-weight:500;margin-left:10px}
.todaycard{display:grid;grid-template-columns:1fr;gap:0;text-decoration:none;color:var(--ink);background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 12px 32px rgba(31,42,68,.10)}
@media(min-width:640px){.todaycard{grid-template-columns:1fr 1fr}}
.todaycard .sign{box-shadow:none;border-radius:0}
.todaycard .tbody{padding:14px 18px 18px}
.todaycard .meta{display:flex;align-items:baseline;gap:6px}.todaycard .meta b{font-family:"Zen Maru Gothic",sans-serif;font-size:40px;font-weight:900;line-height:1}
.todaycard ul{list-style:none;padding:0;margin:8px 0 10px}.todaycard li{padding:4px 0 4px 20px;position:relative;font-size:15px;line-height:1.6}.todaycard li:before{content:"";position:absolute;left:2px;top:13px;width:10px;height:10px;border-radius:50%;background:var(--pin)}
.todaycard .go{display:inline-block;background:var(--pin);color:#fff;font-weight:700;border-radius:999px;padding:8px 18px;font-size:14px;font-family:"Zen Maru Gothic",sans-serif}
.faq details{background:#fff;border-radius:14px;margin:0 0 10px;padding:0 16px}
.more{display:inline-block;color:var(--pin);font-weight:700;font-family:"Zen Maru Gothic",sans-serif;text-decoration:none}
.news .ver{display:flex;align-items:baseline;gap:10px;margin:0 0 6px}.news .ver b{font-family:"Zen Maru Gothic",sans-serif;font-size:18px}.news .ver span{color:var(--sub);font-size:13px}
.news ul{list-style:none;margin:0;padding:0}.news li{padding:6px 0 6px 20px;position:relative;font-size:15px;line-height:1.7}.news li:before{content:"";position:absolute;left:2px;top:15px;width:10px;height:10px;border-radius:50%;background:var(--leaf)}
.nearbtn{width:100%;font-size:17px;font-weight:700;font-family:"Zen Maru Gothic",sans-serif;padding:14px 16px;border:2px solid var(--blue);border-radius:14px;background:#fff;color:var(--blue);cursor:pointer}
.nearbtn:disabled{opacity:.6}
.shots{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 14px;-webkit-overflow-scrolling:touch}
.shots img{flex:none;width:clamp(170px,46vw,230px);height:auto;border-radius:22px;scroll-snap-align:start;box-shadow:0 10px 26px rgba(31,42,68,.16);background:#fff}
.faq summary{cursor:pointer;list-style:none;padding:14px 26px 14px 0;font-family:"Zen Maru Gothic",sans-serif;font-weight:700;font-size:16px;position:relative}
.faq summary::-webkit-details-marker{display:none}
.faq summary:after{content:"+";position:absolute;right:0;top:10px;font-size:22px;color:var(--blue)}
.faq details[open] summary:after{content:"−"}
.faq p{margin:0;padding:0 0 14px;color:#3E4B60;font-size:15px}
.card{background:var(--paper);border-radius:18px;padding:16px 18px}
.hero-copy{text-align:center;max-width:620px;margin:0 auto;padding:22px 18px 6px}
.hero-copy h1{font-size:clamp(26px,6.4vw,38px);font-weight:900;line-height:1.35;margin:0 0 10px;letter-spacing:.02em}
.hero-copy p{margin:0 0 14px;color:#3E4B60}
.samples{display:grid;grid-template-columns:1fr;gap:16px}
@media(min-width:640px){.samples{grid-template-columns:1fr 1fr 1fr}}
.samples a{text-decoration:none;color:var(--ink);display:flex;flex-direction:column}
.samples a .sign{flex:1;display:flex;flex-direction:column}
.samples a .sign .c{margin-top:auto}
.samples .sign .n.long{font-size:clamp(26px,7vw,32px);white-space:nowrap}
.samples .sign .n{font-size:40px}.samples .sign .y{padding-top:12px;font-size:12px}
.samples .meta{display:flex;align-items:baseline;justify-content:center;gap:6px;padding:8px 10px 0}
.samples .meta b{font-family:"Zen Maru Gothic",sans-serif;font-size:30px;font-weight:900;line-height:1}
.samples .c{font-size:14px;padding:6px 14px 14px;line-height:1.6;color:#3E4B60}
.does{list-style:none;padding:0;margin:0}
.does li{display:grid;grid-template-columns:52px 1fr;gap:14px;align-items:start;padding:14px 0;border-bottom:1px dashed var(--line)}.does li:last-child{border:0}
.does .ic{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-size:24px}
.does b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-size:18px;line-height:1.4;margin-bottom:2px}
.does span{color:#3E4B60;font-size:15px}
.steps{counter-reset:s;list-style:none;padding:0;margin:0}
.steps li{counter-increment:s;position:relative;padding:10px 0 10px 50px;font-size:16px}
.steps li:before{content:counter(s);position:absolute;left:0;top:8px;width:36px;height:36px;border-radius:50%;background:var(--blue);color:#fff;font-family:"Zen Maru Gothic",sans-serif;font-weight:900;display:grid;place-items:center}
.rankrow{display:flex;justify-content:space-between;gap:8px}
.regions details{background:#fff;border-radius:14px;padding:0 12px}
.regions summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:12px 26px 12px 2px;font-family:"Zen Maru Gothic",sans-serif;font-weight:700;font-size:16px;position:relative}
.regions summary::-webkit-details-marker{display:none}
.regions summary small{color:var(--sub);font-weight:400;font-size:13px}
.regions summary:after{content:"+";position:absolute;right:4px;top:8px;font-size:22px;color:var(--blue)}
.regions details[open] summary:after{content:"−"}
.regions details .chips{margin:0 0 12px}
${FLOAT_CSS}${D.CSS}
</style></head><body${o.theme ? ` style="${o.theme}"` : ''}>
<header class="skyhead">${top}${hero || ''}${hero && !o.noScene ? SKYLINE_SVG : ''}</header>
<main><article>${body}
${updHtml(canonical)}<footer>${o.noFooterSns ? '' : SNS_HTML}<a href="/">トップ</a><a href="/ranking">ランキング</a><a href="/feature/${seasonKey()}">季節の特集</a><a href="/privacy.html">プライバシーポリシー</a><a href="/terms.html">利用規約</a><a href="/about">運営者について</a><br>© 街巡-まちめぐ-製作委員会</footer>
</article></main>${floatUi('')}</body></html>`;
}

// ★v27：全ページ共通の丸いボタン（↑ ページの先頭へ／← 戻る）と、駅ページのアプリの帯
//   ・「↑」は少しスクロールしてから出る。
//   ・「← 戻る」はサイト内のページから来たときだけ出す（検索や外から来た人を外へ戻さない）。
//   ・下の帯（駅ページ・スマホだけ）は ×で閉じると、そのタブを閉じるまで出ない。
//     ページ下のアプリ紹介（#app）が画面に見えている間は引っ込む（同じ案内を二重に出さない）。
//   ・帯が出ている間は、丸いボタンを帯の上に持ち上げる。
const FLOAT_CSS = `
.rtabs{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 12px}.rtabs a{font-size:13px;padding:5px 11px;border-radius:999px;background:var(--tile);color:var(--ink);text-decoration:none;border:1px solid var(--line)}.rtabs a.on{background:var(--pin);color:#fff;border-color:var(--pin);font-weight:700}
.nb{display:inline-block}
.fh2 .nb+.nb{margin-left:.35em}
.fbtn.big{font-size:15px;padding:10px 18px;background:var(--pin);color:#fff;box-shadow:0 4px 12px rgba(242,107,58,.25)}
.fh1{font-size:clamp(22px,6vw,32px);font-weight:900;line-height:1.35;margin:0 0 10px}
.fh1 .walkpill{display:table;font-size:14px;margin:0 0 12px}
.fh1 .ft{display:block}
.list .fi{display:block;padding:16px 0}
.fi .fh{display:flex;align-items:flex-start;gap:12px}
.fi .fn{flex:1;min-width:0}
.fi .fn>a,.fi .fn>b{font-size:18px;font-weight:900;line-height:1.4}
.fi .fn>a b{font-weight:900}
.fi .fn small{display:flex;align-items:center;gap:6px;margin:4px 0 0;font-size:13px;color:var(--sub)}
.fi .fn small .rk{margin:0;transform:scale(.85)}
.fi .fnote{margin:8px 0 0 48px;font-size:15px;line-height:1.7;color:var(--ink)}
.fi .fnote.fhd{font-weight:900;font-size:16px;line-height:1.6}
.fi .fstory{margin:4px 0 0 48px;font-size:15px;line-height:1.8;color:var(--ink);line-break:strict}
.fi.top .fnote{margin:8px 0 0}.fi.top .fstory{margin:4px 0 0}
.fi .fmeta{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0 0 48px}
.fi .fmeta .best{margin:0}
/* ★v44：特集の写真。広い画面は右の列、スマホは名所名のすぐ下 */
.list .fi.hasph{display:grid;grid-template-columns:minmax(0,1fr) 250px;column-gap:20px;align-items:start;grid-template-rows:auto auto auto 1fr}
.fi.hasph>.fh,.fi.hasph>.fn,.fi.hasph>.fnote,.fi.hasph>.fstory,.fi.hasph>.fmeta{grid-column:1}
.fi.hasph>.fph{grid-column:2;grid-row:1 / span 4}
.fph{margin:0}
.fph img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:12px;background:#EEF2F6}
.fph figcaption{margin-top:4px;font-size:11px;line-height:1.5;color:var(--sub);word-break:break-all}
.fph figcaption a{color:var(--sub)}
@media (max-width:640px){
.list .fi.hasph{display:flex;flex-direction:column}
.fi.hasph>.fh,.fi.hasph>.fn{order:1}.fi.hasph>.fph{order:2;margin:10px 0 0}.fi.hasph>.fnote{order:3}.fi.hasph>.fstory{order:4}.fi.hasph>.fmeta{order:5}
.fi .fnote,.fi .fstory,.fi .fmeta{margin-left:0}
.fph img{aspect-ratio:16/10}
}
.fbtn{display:inline-block;font-size:13px;font-weight:700;color:var(--blue);background:#EEF5FB;border-radius:999px;padding:5px 12px;text-decoration:none}
@media(max-width:480px){.top:has(.aboutbtn) .brand>span>span{display:none}.top:has(.aboutbtn) .brand{min-width:0;overflow:hidden}.top:has(.aboutbtn) .brand b{font-size:13.5px!important;white-space:nowrap;letter-spacing:0!important}.top:has(.aboutbtn) .brand img{width:34px!important;height:34px!important}.aboutbtn{font-size:11.5px!important;padding:5px 8px!important;margin-right:4px!important}}
.aboutbtn{display:inline-block;margin-right:8px;font-size:13px;font-weight:700;color:var(--ink);background:rgba(255,255,255,.75);border:1px solid var(--line);border-radius:999px;padding:6px 12px;text-decoration:none;white-space:nowrap}
.introbar{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:12px 0 0;padding:12px 14px;border-radius:14px;background:linear-gradient(90deg,#FFF3E8,#EAF4FB);text-decoration:none;color:var(--ink);box-shadow:0 6px 18px rgba(31,42,68,.08)}
.introbar .ib-k{font-size:11px;font-weight:900;color:#fff;background:var(--pin);border-radius:999px;padding:2px 9px}
.introbar .ib-t{font-size:14px;font-weight:700}
.introbar .ib-go{margin-left:auto;font-size:13px;font-weight:900;color:var(--pin);white-space:nowrap}
.morelink{margin:12px 0 0;text-align:center}.morelink a{font-size:14px;font-weight:700;color:var(--pin)}
.pastupd{margin-top:4px}.pastupd>summary{cursor:pointer;display:inline-block;list-style:none;font-size:14px;font-weight:700;color:var(--pin);padding:8px 2px}
.pastupd>summary::-webkit-details-marker{display:none}.pastupd>summary:after{content:" ＋"}.pastupd[open]>summary:after{content:" －"}
.updlist .upd{background:#fff;border-radius:14px;margin:0 0 8px;padding:0 16px;box-shadow:0 4px 14px rgba(31,42,68,.06)}
.updlist summary{cursor:pointer;padding:13px 0;display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;list-style:none}
.updlist .dt{margin-left:auto;font-size:13px;color:var(--sub);white-space:nowrap}
.updlist summary:has(.dt):after{margin-left:10px}
.updlist summary::-webkit-details-marker{display:none}
.updlist summary:after{content:"＋";margin-left:auto;color:var(--sub);font-weight:700}
.updlist details[open] summary:after{content:"－"}
.updlist summary b{font-family:"Zen Maru Gothic",sans-serif;font-size:17px}
.updlist .new{font-size:11px;font-weight:900;color:#fff;background:var(--pin);border-radius:999px;padding:2px 8px}
.updlist .os{font-size:11px;font-weight:700;color:#1d5f8a;background:#E3F1FA;border-radius:999px;padding:2px 8px}
.updlist ul{margin:0;padding:0 0 14px 1.1em;line-height:1.75;font-size:14.5px}
.updlist li{margin:2px 0}.updlist li.imp b{color:var(--ink)}
.appbar .t a{color:inherit;text-decoration:underline}
.stag{display:inline-block;align-self:flex-start;margin:0 0 6px 4px;font-size:12px;font-weight:700;color:#fff;background:var(--pin);border-radius:999px;padding:2px 10px}
.walkpill{display:inline-block;vertical-align:middle;font-size:.5em;font-weight:900;color:#fff;background:var(--pin);border-radius:10px;padding:4px 10px 5px;margin:0 8px 6px 0;position:relative;box-shadow:0 3px 8px rgba(242,107,58,.3)}
.walkpill:after{content:"";position:absolute;left:14px;bottom:-6px;border:6px solid transparent;border-top-color:var(--pin);border-bottom:0}
.acc{display:inline-block;font-size:12px;color:#1d5f8a;background:#E3F1FA;border-radius:999px;padding:1px 8px;margin-left:6px}
.best{display:inline-block;font-size:12px;color:#8a4b12;background:#FFF1DE;border-radius:999px;padding:1px 8px;margin-left:4px}
.src{font-size:12px;color:var(--sub);line-height:1.75;margin:10px 4px 0}.src a{color:var(--sub)}
.sns a .h{display:flex;flex-direction:column;align-items:flex-start;line-height:1.25}
.sns a .h small{font-size:11px;font-weight:500;opacity:.92;letter-spacing:.02em}
@media(max-width:480px){.sns{gap:8px!important}.sns a{font-size:12.5px;padding:8px 12px;gap:6px}.sns a .h small{font-size:10.5px}}
.h2row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px}
.h2row h2{margin:0}
.h2row .more{flex:none;background:var(--pin);color:#fff;font-weight:700;font-size:14px;line-height:1;padding:10px 14px;border-radius:999px;text-decoration:none;box-shadow:0 4px 12px rgba(242,107,58,.3);white-space:nowrap}
.chips.strong a{font-weight:700}
.fab{position:fixed;z-index:40;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:48px;height:48px;border-radius:50%;border:0;background:#fff;color:var(--ink);box-shadow:0 6px 18px rgba(31,42,68,.22);display:grid;place-items:center;cursor:pointer;opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .2s,transform .2s,bottom .2s}
.fab.on{opacity:1;pointer-events:auto;transform:none}
.fab svg{width:22px;height:22px}
#fabTop{right:16px}
#fabBack{left:16px;width:auto;padding:0 16px 0 12px;border-radius:999px;gap:4px;grid-auto-flow:column;font:700 15px/1 "Zen Maru Gothic",sans-serif}
body.has-appbar .fab{bottom:calc(92px + env(safe-area-inset-bottom,0px))}
.appbar{position:fixed;z-index:39;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;background:#fff;box-shadow:0 -6px 20px rgba(31,42,68,.14);padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px)) 14px;transform:translateY(110%);transition:transform .25s}
body.has-appbar .appbar{transform:none}
.appbar .t{flex:1;min-width:0;line-height:1.35}
.appbar .t b{display:block;font-family:"Zen Maru Gothic",sans-serif;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.appbar .t span{font-size:12px;color:var(--sub)}
.appbar .badge{flex:none;margin:0}
.appbar .x{flex:none;border:0;background:none;color:var(--sub);font-size:22px;line-height:1;padding:6px;cursor:pointer}
body.appbar-room{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))}
@media (prefers-reduced-motion:reduce){.fab,.appbar{transition:none}}
`;
// ★v30：街力の「データ元」。数字が出るところに必ず添える（初めての人の「この数字どこから？」に答える）
const DATA_SRC_HTML = '<p class="src">データ元：お店・施設の位置は <a href="https://www.openstreetmap.org/copyright" rel="nofollow">OpenStreetMap</a> と <a href="https://overturemaps.org/" rel="nofollow">Overture Maps</a>。駅から500m以内の飲食・商業・生活・医療の施設を数え、近くの名所の加点を足して「街力」（1,000点満点）にしています。</p>';
// ★v73：計算のしかたとデータ元は注釈なので、一覧の下に置く（上は紹介文と順位を先に見せる）
const notesBelow = (t) => `<p class="note" style="margin-top:16px">${t}</p>${DATA_SRC_HTML}`;

// ★v41：トップ（アプリの説明）への導線
const ABOUT_BTN = `<a class="aboutbtn" href="${SITE}/">HOME画面へ</a>`;
// ★v56：どのページにも出す検索窓（タイトルと「HOME画面へ」のあいだ）
const HEAD_SEARCH = `<form class="hsearch" action="/search" method="get" role="search"><input type="search" name="q" placeholder="駅名・路線名・市区町村" aria-label="駅名・路線名・市区町村で探す" enterkeyhint="search"><button type="submit" aria-label="探す"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></form>`;
const INTRO_BAR = `<a class="introbar" href="${SITE}/"><span class="ib-k">アプリ</span><span class="ib-t">この駅のカード、アプリで集められます</span><span class="ib-go">街巡ってどんなアプリ？</span></a>`;
const MORE_LINK = `<p class="morelink"><a href="${SITE}/">街巡ってどんなアプリ？ くわしく見る</a></p>`;

// ★v41：アップデート履歴（updates.json）。無ければ従来の「最新版のお知らせ」
const UPDATES = (() => {
  try { const j = JSON.parse(fs.readFileSync(path.join(__dirname, 'updates.json'), 'utf8')); return Array.isArray(j.items) ? j : null; }
  catch (e) { console.warn('[v41] updates.json なし（最新版のお知らせだけ）'); return null; }
})();
// ★v88（ともき 2026-12-28）：トップの「全国の主な駅」は外した（県のページが充実したため。42駅とも県のページに載っている）。
//   全国ランキングへは「街力の高い駅」の右上のボタンから行ける（v89：TOP100 の札も付けない）
// ★v49：公開日 d が無い版は「申請と同時に上げた、まだ公開されていない版」。
//   App Store にその版が出るまで隠し、出たら公開日（日本時間）を入れて見せる。
//   ・版の比べ方は数字ごと（2.4.10 は 2.4.9 より新しい）。
//   ・一度分かった公開日は、動いている間は覚えておく（次の版が出ても日付が消えない）。
//   ・os が付いた版（Android だけ等）は App Store では確かめられないので、d が無くても出す
//     （運用は「Android だけの版は d を書いて上げる」）。
const _updSeenDate = {};   // 版 → 公開日（'2026-10-04'）
const _updShown = {};      // ログを1回だけ出すための控え
function cmpVer(a, b) {
  const pa = String(a || '').split('.').map((x) => parseInt(x, 10) || 0);
  const pb = String(b || '').split('.').map((x) => parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d !== 0) return d < 0 ? -1 : 1;
  }
  return 0;
}
// App Store の日時（UTC の ISO 形式）→ 日本時間の日付 '2026-10-04'。読めなければ ''
function jstDateOf(iso) {
  const t = Date.parse(String(iso || ''));
  if (!Number.isFinite(t)) return '';
  return new Date(t + 9 * 3600 * 1000).toISOString().slice(0, 10);
}
const _hasDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d || ''));
function visibleUpdates(store) {
  if (!UPDATES) return null;
  const st = store || storeInfo;
  const sv = st.version || '';
  const sd = jstDateOf(st.releasedAt);
  if (sv && sd) _updSeenDate[sv] = sd;
  const items = [];
  for (const e of UPDATES.items) {
    if (_hasDate(e.d)) { items.push(e); continue; }   // 日付あり＝今までどおり出す
    if (e.os) { items.push(e); continue; }            // Android だけ等＝確かめようがないので出す
    if (!sv || cmpVer(e.v, sv) > 0) continue;         // App Store にまだ出ていない＝隠す
    const d = _updSeenDate[e.v] || '';
    if (!_updShown[e.v]) { _updShown[e.v] = true; console.log(`[v49] アップデート履歴：${e.v} を公開（App Store の版 ${sv}・公開日 ${d || '不明'}）`); }
    items.push(d ? { ...e, d } : e);
  }
  return { ...UPDATES, items };
}
function updatesBlock() {
  const VIS = visibleUpdates();
  if (!VIS || !VIS.items.length) return newsBlock();
  const li = (n) => n.b ? `<li class="imp"><b>${esc(n.t)}</b></li>` : `<li>${esc(n.t)}</li>`;
  // ★v43：公開日（日本時間）。"2026-09-27" → 「2026年9月27日」。形が違えば出さない
  const day = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d || '')); return m ? `<span class="dt">${+m[1]}年${+m[2]}月${+m[3]}日</span>` : ''; };
  const one = (e, i) => `<details class="upd"${i === 0 ? ' open' : ''}><summary><b>バージョン ${esc(e.v)}</b>${i === 0 ? '<span class="new">最新</span>' : ''}${e.os ? `<span class="os">${esc(e.os)}のみ</span>` : ''}${day(e.d)}</summary><ul>${(e.notes || []).map(li).join('')}</ul></details>`;
  // ★v42：最新だけ開いて見せ、それより前は「過去のアップデート一覧」の中にしまう
  const [latest, ...older] = VIS.items;
  const past = older.length
    ? `<details class="pastupd"><summary>過去のアップデート一覧（${older.length}件）</summary><div class="updlist" style="margin-top:10px">${older.map((e) => one(e, 1)).join('')}</div><p class="note" style="margin-top:6px">新しい順。太字は大きな変更です。</p></details>`
    : '';
  return `<section><h2>最新のアップデート</h2><div class="updlist">${one(latest, 0)}</div>${past}</section>`;
}

function floatUi(appBarHtml) {
  return `${appBarHtml || ''}<button type="button" class="fab" id="fabBack" aria-label="前のページに戻る"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/></svg>戻る</button><button type="button" class="fab" id="fabTop" aria-label="ページの先頭へ"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/></svg></button>
<script>(function(){
var t=document.getElementById('fabTop'),b=document.getElementById('fabBack'),bar=document.getElementById('appbar'),body=document.body;
var sameSite=false;try{sameSite=!!document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1}catch(e){}
if(sameSite)b.classList.add('on');
b.addEventListener('click',function(){history.back()});
t.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
function onScroll(){t.classList.toggle('on',window.scrollY>600)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(bar){
 var closed=false;try{closed=sessionStorage.getItem('mm_appbar_closed')==='1'}catch(e){}
 if(!closed){
  body.classList.add('appbar-room');
  var show=function(v){body.classList.toggle('has-appbar',v)};show(true);
  bar.querySelector('.x').addEventListener('click',function(){show(false);body.classList.remove('appbar-room');try{sessionStorage.setItem('mm_appbar_closed','1')}catch(e){}bar.remove()});
  var inv=document.getElementById('app');
  if(inv&&'IntersectionObserver' in window){new IntersectionObserver(function(es){if(document.body.contains(bar))show(!es[0].isIntersecting)}).observe(inv)}
 }
}
})();</script>`;
}

function storeBadges(ua, h) {
  const APPLE_BADGE = 'https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/ja-jp';
  const GOOGLE_BADGE = 'https://play.google.com/intl/ja/badges/static/images/badges/ja_badge_web_generic.png';
  // ★v21：Google の画像は上下に透明の余白（250pxのうち上29・下29）がある。見えている高さを Apple とそろえる
  const gh = Math.round(h * 250 / 192), gm = Math.round(h * 29 / 192);
  // ★v37：どこから来たかをストアに渡す（Play＝参照元、App Store＝pt があるときだけキャンペーン）
  const pt = (process.env.APPSTORE_PT || '').trim();
  const aHref = /^\d+$/.test(pt) ? `${APP_STORE_URL}${APP_STORE_URL.includes('?') ? '&' : '?'}pt=${pt}&ct=hp&mt=8` : APP_STORE_URL;
  const gHref = `${PLAY_URL}${PLAY_URL.includes('?') ? '&' : '?'}referrer=${encodeURIComponent('utm_source=machimegu.com&utm_medium=hp')}`;
  const a = `<a class="badge" href="${esc(aHref)}"><img src="${APPLE_BADGE}" alt="App Storeからダウンロード" style="height:${h}px"></a>`;
  const g = `<a class="badge" href="${esc(gHref)}"><img src="${GOOGLE_BADGE}" alt="Google Play で手に入れよう" style="height:${gh}px;margin:${-gm}px 0"></a>`;
  return /iPhone|iPad|iPod/i.test(ua) ? a : /Android/i.test(ua) ? g : a + g;
}



// ★v65（ともき・2026-11-02「友だちに教えたい」）：machimegu.com/app ＝ アプリを教える1本のリンク
//   アプリの設定「まちめぐを友だちに教える」からシェアする。
//   ・iPhone → App Store／Android → Google Play へそのまま移る（302）。
//   ・パソコンや、リンクの下見をする仕組み（X・LINE・Slack などの bot）には、アイコンとストアのバッジのページを出す
//     （下見用の og を読ませるため。bot をストアへ飛ばすと、下見がストアの画面になってしまう）。
//   ・駅ページのユニバーサルリンク（/station/*）とは別の道なので、アプリが入っていてもアプリは開かない。
const APP_SHARE_BOT = /bot|crawl|spider|facebookexternalhit|line-poker|slack|discord|whatsapp|telegram|skype|embed|preview|bingpreview/i;
app.get('/app', pageLimiter, (req, res) => {
  try {
    const ua = req.get('user-agent') || '';
    res.set('Vary', 'User-Agent');
    res.set('Cache-Control', 'no-store');
    if (!APP_SHARE_BOT.test(ua)) {
      const pt = (process.env.APPSTORE_PT || '').trim();
      if (/iPhone|iPad|iPod/i.test(ua)) {
        const to = /^\d+$/.test(pt) ? `${APP_STORE_URL}?pt=${pt}&ct=share&mt=8` : APP_STORE_URL;
        console.log('[app] → App Store');
        return res.redirect(302, to);
      }
      if (/Android/i.test(ua)) {
        console.log('[app] → Google Play');
        return res.redirect(302, `${PLAY_URL}&referrer=${encodeURIComponent('utm_source=share&utm_medium=app')}`);
      }
    }
    const nSt = STATIONS.length.toLocaleString('ja-JP');
    const body = `<section class="invite" style="margin-top:24px"><img class="icon" src="/logo192.png" alt="街巡-まちめぐ- のアイコン"><h1 style="font-size:clamp(24px,5.6vw,32px);font-weight:900;margin:8px 0">街巡-まちめぐ-</h1><p class="pitch">駅から500m以内で5分立ち止まると、その街のカードが1枚。全国${nSt}駅の散歩アプリ（無料）</p>${storeBadges('', 46)}<p class="note" style="margin-top:14px"><a href="/">まちめぐのホームページへ</a></p></section>`;
    res.set('Content-Type', 'text/html; charset=utf-8');
    res.send(pageShell('街巡-まちめぐ-｜駅で5分、カードを集める散歩アプリ', `駅で5分立ち止まると、その街のカードが1枚。季節と時間で色が変わるカードを集める、全国${nSt}駅の散歩アプリ（無料）。`, body, '', '', null, '<meta name="robots" content="noindex">'));
  } catch (e) { console.error('[v65] app失敗:', e.message); res.redirect(302, '/'); }
});

// ★v23：SNS（アプリの設定にあるものと同じ）
const SNS_X = 'https://x.com/machimegux';
const SNS_IG = 'https://www.instagram.com/machimegu2026/';
const SNS_HTML = `<p class="sns"><a class="x" href="${SNS_X}" rel="me noopener" target="_blank" aria-label="X（旧Twitter）@machimegux"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.3L6.4 22H3.3l7.3-8.3L1 2h6.3l4.4 5.8L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z"/></svg><span class="h">最新情報をGET！<small>@machimegux</small></span></a><a class="ig" href="${SNS_IG}" rel="me noopener" target="_blank" aria-label="Instagram @machimegu2026"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21.9 8c-.1-1.6-.4-3-1.6-4.2S17.6 2.2 16 2.1C14.3 2 9.7 2 8 2.1 6.4 2.2 5 2.5 3.8 3.7S2.2 6.4 2.1 8C2 9.7 2 14.3 2.1 16c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.7.1 6.3.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.7.1-6.3 0-8Zm-2.1 9.8a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4a3.3 3.3 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7a3.3 3.3 0 0 1 1.8-1.8C7.9 4.1 11 4.2 12 4.2s4.4-.1 5.7.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7Z"/></svg><span class="h">街の風景をシェア中<small>@machimegu2026</small></span></a></p>`;
// ★v23：サイトのアクセス解析（Railway の GA4_MEASUREMENT_ID を入れたときだけ動く）
//   ストアのボタンを押したら store_click（ios / android）を送る
function gaHead() {
  const id = (process.env.GA4_MEASUREMENT_ID || '').trim();
  if (!/^G-[A-Z0-9]+$/.test(id)) return '';
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>try{if(localStorage.getItem('mm_ga_off')==='1')window['ga-disable-${id}']=true;}catch(e){}
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');
function mmPlace(a){return a.closest('.appbar')?'appbar':a.closest('.invite')?'invite':a.closest('.hero-copy')?'hero':a.closest('header,.tb')?'header':'other';}
function mmPage(){var p=location.pathname.split('/')[1]||'top';return p;}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.href||'';
if(h.indexOf('apps.apple.com')>=0)gtag('event','store_click',{store:'ios',place:mmPlace(a),page_type:mmPage()});else if(h.indexOf('play.google.com')>=0)gtag('event','store_click',{store:'android',place:mmPlace(a),page_type:mmPage()});
else if(h.indexOf('x.com/machimegux')>=0||h.indexOf('instagram.com/machimegu2026')>=0)gtag('event','sns_click',{sns:h.indexOf('x.com')>=0?'x':'instagram'});});</script>`;
}


// ★v25：最新版のお知らせ（App Store の版とリリースノートから自動）
function newsBlock() {
  if (!storeInfo.version || !storeInfo.notes) return '';
  const d = storeInfo.releasedAt ? new Date(new Date(storeInfo.releasedAt).getTime() + 9 * 3600 * 1000) : null;
  const when = d && !isNaN(d) ? `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日` : '';
  const lines = storeInfo.notes.split(/\r?\n/).map((l) => l.trim().replace(/^[・\-\*●■◆]\s*/, '')).filter(Boolean).slice(0, 6);
  return `<section><h2>最新版のお知らせ</h2><div class="card news"><p class="ver"><b>バージョン ${esc(storeInfo.version)}</b>${when ? `<span>${when}</span>` : ''}</p><ul>${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div></section>`;
}

// ★v22：よくある質問（トップに表示＋構造化データ）
const FAQ = [
  ['無料で使えますか？', 'はい。チェックインやカード集め、街力の確認など、基本の機能はすべて無料です。広告の非表示などができるPro版（買い切り）もあります。'],
  ['どうやってカードがもらえますか？', '駅から500m以内で5分過ごすとチェックインが完了し、その駅のカードが1枚もらえます。画面を消してポケットに入れたままで大丈夫です。'],
  ['1日に何駅まで記録できますか？', '1日3駅までです。急いで回るのではなく、ひとつの街をゆっくり歩いてほしいからです。'],
  ['位置情報はどう使われますか？', 'チェックインの5分間だけ使い、終わると自動で止まります。位置情報を第三者に販売・提供することはありません。'],
  ['電池の減りは大丈夫ですか？', '位置情報を使うのはチェックイン中の5分間だけにして、電池の減りを小さく抑えています。'],
  ['対応している駅の数は？', '全国8,981駅です。いま営業している駅だけを入れていて、廃止された駅は入れていません。乗り換え駅は1駅と数えています（路線ごとに数えると約1万駅）。'],
  ['街力とは何ですか？', '駅から500m以内にある飲食・お店・生活・医療の施設の数をもとに、全国8,981駅を1,000点満点で採点したものです。S・A・B・C・Dの5つのランクがあります。'],
];
// ★v22：今日の一駅（JSTの日付で毎日かわる。Sか Aで、ふりがなとコメントがある駅から）
let _pickPool = { builtAt: -1, list: [] };
function todayPick(region) {
  if (_pickPool.builtAt !== scoresCache.builtAt) {
    _pickPool = { builtAt: scoresCache.builtAt, list: STATIONS.filter((st) => { const s = scoreOf(st.id); const t = textOf(st.id) || {}; return s && (s.rank === 'S' || s.rank === 'A') && STATION_YOMI[st.id] && (t.features || []).length >= 2; }) };
  }
  const r = REGION_BY_KEY[region] ? region : 'kanto';
  const L0 = _pickPool.list.filter((st) => regionOfPref(st.pref) === r);
  const L = L0.length ? L0 : _pickPool.list; if (!L.length) return '';
  const d = new Date(Date.now() + 9 * 3600 * 1000);
  const key = `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}|${r}`;
  let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const st = L[h % L.length], s = scoreOf(st.id), t = textOf(st.id) || {}, c = RANK_COLOR[s.rank] || '#888';
  return `<section class="today"><h2>今日の一駅<small>${d.getUTCMonth() + 1}月${d.getUTCDate()}日・${esc(REGION_BY_KEY[r].n)}</small></h2>${regionTabs(r, '/')}<a class="todaycard" href="${stationUrl(st)}" style="--ar:${c}">
<div class="sign"><div class="y">${esc(STATION_YOMI[st.id])}</div><div class="n">${esc(st.name)}</div><div class="p">${esc(st.pref)}${t.location ? '　' + esc(t.location) : ''}</div><div class="band" style="background:${c}"></div></div>
<div class="tbody"><div class="meta"><b style="color:${c}">${s.score}</b><span>点</span><span class="rk" style="background:${c}">${esc(s.rank)}</span></div><ul>${(t.features || []).map((f) => `<li>${esc(f)}</li>`).join('')}</ul><span class="go">この駅のページを見る</span></div></a></section>`;
}
function siteJsonLd() {
  const app = { '@context': 'https://schema.org', '@type': 'MobileApplication', name: '街巡-まちめぐ-', operatingSystem: 'iOS, Android', applicationCategory: 'TravelApplication',
    description: '全国8,981駅の駅から500m以内で5分立ち止まると、その街のカードが1枚もらえる街歩きアプリ。', url: `${SITE}/`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' }, installUrl: APP_STORE_URL };
  if (storeInfo.ratingCount >= 5) app.aggregateRating = { '@type': 'AggregateRating', ratingValue: storeInfo.rating.toFixed(1), ratingCount: storeInfo.ratingCount };
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const org = { '@context': 'https://schema.org', '@type': 'Organization', name: '街巡-まちめぐ-', url: `${SITE}/`, logo: `${SITE}/logo512.png`, sameAs: [SNS_X, SNS_IG, APP_STORE_URL, PLAY_URL] };
  return `<script type="application/ld+json">${JSON.stringify(app)}</script><script type="application/ld+json">${JSON.stringify(faq)}</script><script type="application/ld+json">${JSON.stringify(org)}</script>`;
}

// ★v36：地方ごとに作り置く（7地方×端末の種類）
const _topCacheMap = new Map();
let _topCache = { key: '', html: '' };
app.get('/', (req, res) => {
  try {
    const ua = req.get('user-agent') || '';
    const dev = /iPhone|iPad|iPod/i.test(ua) ? 'i' : /Android/i.test(ua) ? 'a' : 'p';
    const jd = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
    // ★v32：見に来た人の地方で「今日の一駅」「季節の特集」が変わるので、地方ごとに作り置く
    const region = regionOfReq(req, res);
    const key = `${dev}|${region}|${scoresCache.builtAt}|${jd}|${storeInfo.ratingCount}|${storeInfo.shots.length}|${storeInfo.version}|${seasonKey()}`;
    _topCache = _topCacheMap.get(key) || { key: '', html: '' };
    if (_topCache.key !== key) {
      // ★v36：街力TOP12 も見に来た人の地方で
      const top = STATIONS.filter((st) => regionOfPref(st.pref) === region).map((st) => [st, scoreOf(st.id)]).filter(([, s]) => s)
        .sort((a, b) => b[1].score - a[1].score).slice(0, 12);
      const topHtml = D.rankList(top.map(([st, s]) => ({ href: stationUrl(st), name: st.name, sub: st.pref, rank: s.rank, val: s.score, unit: '点', hook: _hook1(st) })), 12);
      const picks = ['札幌_北海道', '仙台_宮城県', '横浜_神奈川県', '金沢_石川県', '名古屋_愛知県', '京都_京都府', '梅田_大阪府', '三ノ宮_兵庫県', '広島_広島県', '博多_福岡県']
        .map((id) => STATIONS_BY_ID.get(id)).filter(Boolean)
        .map((st) => `<a href="${stationUrl(st)}">${esc(st.name)}</a>`).join('');
      const sample = (id, label, comment) => {
        const st = STATIONS_BY_ID.get(id); if (!st) return '';
        const sc = scoreOf(st.id) || { score: 0, rank: 'D' }; const t = textOf(st.id) || {};
        const c = RANK_COLOR[sc.rank] || '#888';
        return `<a href="${stationUrl(st)}" style="--ar:${c}"><div class="sign"><div class="y">${esc(STATION_YOMI[st.id] || '')}</div><div class="n${st.name.length >= 5 ? ' long' : ''}">${esc(st.name)}</div><div class="p">${esc(st.pref)}${t.location ? '　' + esc(t.location) : ''}</div><div class="band" style="background:${c}"></div>
<div class="meta"><b style="color:${c}">${sc.score}</b><span>点</span><span class="rk" style="background:${c}">${esc(sc.rank)}</span></div><div class="c">${esc(comment || (t.features || [])[0] || '')}</div></div></a>`;
      };
      const hero = `<div style="max-width:560px;margin:0 auto;padding:10px 18px 0"><div class="sign"><div class="y">まちめぐ</div><div class="n">街巡</div><div class="p">全国8,981駅</div><div class="band" style="background:var(--pin)"></div><div class="lr"><span>← いつもの駅</span><span class="r">知らない街 →</span></div></div></div>
<div class="hero-copy"><h1>駅で5分、<br>カードを集める散歩アプリ。</h1><p>駅から500m以内で5分立ち止まると、その街のカードが1枚。季節と時間で色が変わるカードを集めながら、まだ降りたことのない駅へ。</p>${storeBadges(ua, 46)}</div><img class="hmg" src="/assets/mp_walk.webp" alt="" width="67" height="108">`;
      const body = `
${storeInfo.shots.length ? `<section><h2>アプリの画面</h2><div class="shots" tabindex="0" aria-label="アプリの画面（横にスクロール）">${storeInfo.shots.map((u, i) => `<img src="${esc(u)}" alt="街巡-まちめぐ- のアプリ画面 ${i + 1}" loading="lazy" width="230" height="498">`).join('')}</div></section>` : ''}
${D.nextCards('今日の「知ってた？」', D.todayHooks(PREFS.filter((x) => regionOfPref(x) === region), jd))}
${todayPick(region)}
${seasonBlock(region)}
<section><h2>こんな街が、1枚のカードに<small style="font-size:14px;color:var(--sub);margin-left:8px">${esc(REGION_BY_KEY[region].n)}</small></h2><p class="note">全国8,981駅すべてに、街力の点数と、その街ならではのひとことがあります。</p>
<div class="samples">${(SAMPLES[region] || SAMPLES.kanto).map(([id, lb, cm]) => sample(id, lb, cm)).join('')}</div></section>
${TRACK_SVG}
<section><h2>できること</h2><div class="tickets">
<div class="ticket"><div class="stub">🎴</div><div class="body"><b>街のカードを集める</b><span>駅の近くに5分いるだけ。季節・時間帯・天気でカードの色が変わり、同じ駅でも別の1枚になります。カードの裏には、その日に撮った写真も貼れます。</span><small>全国8,981駅 有効</small></div></div>
<div class="ticket"><div class="stub">📊</div><div class="body"><b>街の力を数字で見る</b><span>駅から500m以内の飲食・お店・暮らし・医療の施設を数えて、全駅を1,000点満点で採点。知らない駅も、降りる前に少しだけわかります。</span><small>S・A・B・C・D の5ランク</small></div></div>
<div class="ticket"><div class="stub">🏅</div><div class="body"><b>路線や街を制覇する</b><span>路線・市区町村・都道府県ごとに制覇バッジ。いつもの沿線から、少しずつ地図が埋まっていきます。</span><small>銅・銀・金の3段階</small></div></div>
</div></section>
<section><h2>使い方</h2><div class="card"><ol class="route">
<li><span class="st">1</span><b>アプリを開く</b><span>地図に、近くの駅が並びます</span></li>
<li><span class="st">2</span><b>行きたい駅をタップ</b><span>チェックインが始まります</span></li>
<li><span class="st">3</span><b>駅のまわりを5分歩く</b><span>画面は消していて大丈夫。ポケットのままで</span></li>
<li class="goal"><span class="st">★</span><b>その街のカードが手に入る</b><span>記録できるのは1日3駅まで。ひとつの街を、ゆっくり</span></li>
</ol></div></section>
${TRACK_SVG}
<section><h2>駅を調べる</h2>
${NEAR_BUTTON}
<form class="find" action="/search" method="get" style="margin-top:14px"><input type="search" name="q" placeholder="駅名（例：東陽町）" aria-label="駅名"><button type="submit">調べる</button></form>
<p class="chips" style="margin-top:12px">${picks}</p></section>
<section><div class="h2row"><h2>街力の高い駅<small style="font-size:14px;color:var(--sub);margin-left:8px">${esc(REGION_BY_KEY[region].n)}</small></h2><a class="more" href="/ranking">全国ランキング</a></div>${regionTabs(region, '/')}${topHtml}${DATA_SRC_HTML}
<p class="chips strong" style="margin-top:12px"><a href="/ranking/food">飲食店が多い駅</a><a href="/ranking/life">生活施設が多い駅</a><a href="/ranking/sights">名所が近い駅</a><a href="/ranking/oldest">開業が古い駅</a></p></section>
<section><h2>都道府県から探す</h2><div class="regions">${[['北海道・東北', 0, 7], ['関東', 7, 14], ['中部', 14, 23], ['近畿', 23, 30], ['中国', 30, 35], ['四国', 35, 39], ['九州・沖縄', 39, 47]].map(([name, a, b]) => `<details><summary>${name}<small>${b - a}都道府県</small></summary><p class="chips">${PREFS.slice(a, b).map((p) => `<a href="${prefUrl(p)}">${p}</a>`).join('')}</p></details>`).join('')}</div></section>
${updatesBlock()}
<section><h2>よくある質問</h2><div class="faq">${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>
<section class="invite"><img class="icon" src="/logo192.png" alt="街巡-まちめぐ- のアイコン"><h2>さあ、街にでよう。</h2><p class="pitch">街巡-まちめぐ-（無料）</p>${storeBadges(ua, 46)}<p class="note" style="margin:12px 0 0">街で見つけた1枚は X とインスタでも</p>${SNS_HTML}${EVENING_SVG}</section>`;
      _topCache = { key, html: pageShell('街巡-まちめぐ- 駅で5分、カードを集める散歩アプリ｜全国8,981駅のスタンプラリー',
        '全国8,981駅の駅から500m以内で5分立ち止まると、その街のカードが1枚。街力（1,000点満点）で駅を比べて、路線や街を制覇する街歩きアプリ。無料。', body, `${SITE}/`, hero, ua, siteJsonLd(), { noFooterSns: true }) };
    }
    res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'private, no-cache')  // ★v32：地方で中身が変わるので共有キャッシュさせない;
    if (_topCacheMap.size > 40) _topCacheMap.clear();
    _topCacheMap.set(key, _topCache);
    res.send(_topCache.html);
  } catch (e) {
    console.error('[v16] トップ失敗:', e.message);
    // ★v90：旧Web版が無くなったので、短い案内を出す（5秒後に開き直す）
    res.status(503).set({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '5' })
      .send('<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="refresh" content="5"><title>街巡-まちめぐ-</title><p style="font:16px/1.8 sans-serif;text-align:center;margin-top:30vh">ただいま準備しています。<br>5秒後にもう一度ひらきます。</p></html>');
  }
});


// ═══════════════════════════════════════════════════════════════
// ★v17：路線ページ /line/路線名 ・ 市区町村ページ /area/県/市区町村
//   駅ページ同士をつなぐハブ。「東西線 駅 一覧」「江東区 駅 ランキング」の検索の受け皿。
// ═══════════════════════════════════════════════════════════════
const _hook1 = (st) => ((textOf(st.id) || {}).features || [])[0] || '';
const _inviteHtml = (ua, pitch) => `<section class="invite"><img class="icon" src="/logo192.png" alt="街巡-まちめぐ- のアイコン"><h2>街巡-まちめぐ-</h2><p class="pitch phr">${D.phr(pitch)}</p>${storeBadges(ua, 46)}${MORE_LINK}${EVENING_SVG}</section>`;
function listPage(req, res, { title, h1, lead, stations, canonical, crumbs, badge, noindex, guide, guideTitle, region, sign, color, town, next, key, skip, short }) {
  const rows = stations.map((st) => [st, scoreOf(st.id) || { score: 0, rank: 'D', details: {} }])
    .sort((a, b) => b[1].score - a[1].score);
  const n = rows.length;
  const avg = n ? Math.round(rows.reduce((a, [, s]) => a + s.score, 0) / n) : 0;
  const cnt = { S: 0, A: 0, B: 0, C: 0, D: 0 };
  rows.forEach(([, s]) => { cnt[s.rank] = (cnt[s.rank] || 0) + 1; });
  const foodOf = (s) => ((s.details || {})['飲食'] || {}).count || 0;
  const food = rows.slice().sort((a, b) => foodOf(b[1]) - foodOf(a[1]))[0];
  const old = rows.map(([st]) => [st, yearNum((textOf(st.id) || {}).opened)]).filter(([, y]) => y).sort((a, b) => a[1] - b[1])[0];
  const ua = req.get('user-agent') || '';
  const onLine = !region;   // 路線のページだけ、駅の市区町村も添える
  const body = `<p class="crumbs">${crumbs}</p>
${guide ? D.story({ key, title: guideTitle, text: guide, stations, skip }) : ''}
${n >= 3 ? town : ''}
<section>${D.h2two(short, '街力ランキング')}${topLine(rows.map(([st, x]) => [st, `街力${x.score}点`]))}${D.rankList(rows.map(([st, s]) => ({ href: stationUrl(st), name: st.name, sub: onLine ? (textOf(st.id) || {}).location || st.pref : '', rank: s.rank, val: s.score, unit: '点', hook: _hook1(st) })))}</section>
${n >= 2 ? D.stats([{ k: '駅の数', v: n, u: '駅' }, { k: '街力の平均', v: avg, u: '点' },
    food && foodOf(food[1]) ? { k: '飲食店がいちばん多い', v: foodOf(food[1]).toLocaleString(), u: '店', n: ekiName(food[0].name), href: stationUrl(food[0]) } : null,
    old ? { k: 'いちばん古い', v: old[1], u: '年', n: ekiName(old[0].name), href: stationUrl(old[0]) } : null], cnt) : ''}
${notesBelow(lead)}
${next}
${badge ? `<section><h2>制覇バッジ</h2><div class="badge-note"><span>${badge}</span></div></section>` : ''}
${_inviteHtml(ua, '駅から500m以内で5分立ち止まると、その街のカードが1枚（無料）')}`;
  res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'public, no-cache');
  res.send(pageShell(title, guide ? `${aboutLead(guide, 80)}${h1}（全${n}駅）。` : `${h1}。${lead.replace(/<[^>]+>/g, '')}`, body, canonical, `<div class="sgw">${sign}</div>`, ua, regionMemo(region) + (noindex ? '<meta name="robots" content="noindex,follow">' : '') + itemListLd(h1, rows.slice(0, 20).map((x) => x[0])), { noScene: true, theme: D.themeVars(color) }));
}

function _lineSign(l, sts) {
  const [op, nm] = D.splitLine(l); const g = D.orderOf(l, sts)[0]; const loop = D.LOOPS.has(l) || g.length < 2;
  const end = (st) => ({ href: stationUrl(st), t: st.name, s: 'はしの駅' });
  return D.sign({ over: op, name: nm, under: `全${sts.length}駅 街力ランキング`, left: loop ? null : end(g[0]), right: loop ? null : end(g[g.length - 1]) });
}
function _lineTown(l, sts) {
  return D.streetscape(D.orderOf(l, sts), { title: `${D.splitLine(l)[1]}の街なみ`, sub: '横にすべらせて、ひと駅ずつ。気になる駅は押してみて。', color: D.lineColor(l), branch: true });
}
app.get('/line/:line', pageLimiter, (req, res) => {
  try {
    const l = req.params.line;
    const sts = STATIONS.filter((st) => (st.lines || []).includes(l));
    if (!sts.length) return res.status(404).send(pageShell('路線が見つかりません｜街巡-まちめぐ-', '', D.lost('路線が見つかりませんでした', '路線名の一部でも探せます。')));
    const prefs = [...new Set(sts.map((st) => st.pref))];
    listPage(req, res, {
      title: `${l}の栄えている駅・便利な駅ランキング｜街力順・全${sts.length}駅｜街巡-まちめぐ-`,
      h1: `${l}の駅 街力ランキング`,
      lead: `${esc(l)}の全${sts.length}駅を、駅から500m以内のお店や施設から計算した「街力」（1,000点満点）で並べました。`,
      stations: sts, canonical: lineUrl(l), guide: guides.line[l], guideTitle: `${D.splitLine(l)[1]}はどんな路線？`,
      crumbs: `<a href="/">街巡-まちめぐ-</a> › ${prefs.map((p) => `<a href="${prefUrl(p)}">${esc(p)}</a>`).join('・')} › ${esc(l)}`,
      key: `l${l}`, short: D.splitLine(l)[1], color: D.lineColor(l),
      sign: _lineSign(l, sts), town: _lineTown(l, sts),
      next: D.nextCards('つぎは、どの線に乗る？', D.transfers(l, sts).filter(([x]) => guides.line[x]).slice(0, 12).map(([x, k]) => ({ ...D.lineCard(x), tag: `${k > 1 ? `${k}つの駅` : ekiName((sts.find((q) => (q.lines || []).includes(x)) || {}).name || '')}で乗りかえ` }))),
      badge: `アプリで${esc(l)}の${sts.length}駅にチェックインすると「${esc(l)}の路線制覇」バッジ（3割で銅・6割で銀・全駅で金）。`,
    });
  } catch (e) { console.error('[v17] 路線ページ失敗:', e.message); res.status(500).send('ただいま表示できません'); }
});

// ★v47：運営者について（誰が・何のデータで・どう作っているか）
app.get('/about', pageLimiter, (req, res) => {
  try {
    const ua = req.get('user-agent') || '';
    const nSt = STATIONS.length.toLocaleString('ja-JP');
    const body = `<p class="crumbs"><a href="/">街巡-まちめぐ-</a> › 運営者について</p>
<section style="margin-top:14px"><h1 style="font-size:clamp(24px,5.6vw,32px);font-weight:900;margin:0 0 8px">運営者について</h1>
<p>街巡-まちめぐ-は、全国${nSt}駅を舞台にした街歩きアプリと、その駅の情報をまとめたこのサイトです。駅の近くに5分いると、その街のカードが1枚手に入ります。</p></section>
<section><h2>運営者</h2><p>街巡-まちめぐ-開発者（個人で開発・運営しています）</p></section>
<section><h2>このサイトのデータ</h2>
<ul>
<li><b>街力（1,000点満点）</b>：駅から500m以内にある飲食・商業・生活・医療の施設の数を数え、近くの名所（大学・大きな公園・名刹・美術館・ランドマークなど）の加点を足して計算しています。施設の位置は <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> と <a href="https://overturemaps.org/" rel="noopener">Overture Maps</a> のデータです。データは定期的に更新しています（現在：${esc(scoresCache.version || '')}）。</li>
<li><b>駅名標のとなりの駅</b>：HeartRails Express のデータを加工して作成しています。</li>
<li><b>駅の紹介コメント・ふりがな</b>：全${nSt}駅ぶんを、街巡-まちめぐ-が独自に書いています。</li>
</ul>
<p class="note">データの誤りに気づいたら、アプリの各駅の画面にある「駅の情報を送る」から教えてください。確認して直します。</p></section>
<section><h2>アプリ</h2><p>街巡-まちめぐ-は、iPhone と Android で無料で使えます。</p>${storeBadges(ua, 46)}</section>
<section><h2>お問い合わせ</h2><p>X（旧Twitter）の <a href="https://x.com/machimegux" rel="noopener">@machimegux</a> へのメッセージ、またはアプリの中の「ご意見・ご要望」からお送りください。</p></section>
<section><h2>関連するページ</h2><p class="chips"><a href="/ranking/machiryoku">栄えている駅・便利な駅 全国ランキング</a><a href="/ranking">ランキング一覧</a><a href="/privacy.html">プライバシーポリシー</a><a href="/terms.html">利用規約</a></p></section>`;
    const ld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'AboutPage', name: '運営者について', url: `${SITE}/about`, mainEntity: { '@type': 'Organization', name: '街巡-まちめぐ-開発者', url: SITE, sameAs: ['https://x.com/machimegux', 'https://www.instagram.com/machimegu2026/'] } })}</script>`;
    res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'public, no-cache');
    res.send(pageShell('運営者について｜街巡-まちめぐ-', `街巡-まちめぐ-の運営者と、全国${nSt}駅の街力・駅情報のデータについて。`, body, `${SITE}/about`, '', ua, ld));
  } catch (e) { console.error('[v47] about失敗:', e.message); res.status(500).send('ただいま表示できません'); }
});
function _areaParts(pref, city, sts) {
  const { near, west, east } = D.nearAreas(pref, city, 8);
  const go = (a, s) => a && { href: areaUrl(a.pref, a.city), t: a.city, s };
  const ls = {}; for (const st of sts) for (const l of st.lines || []) ls[l] = (ls[l] || 0) + 1;
  const lines = Object.entries(ls).sort((a, b) => b[1] - a[1]).map(([l]) => l);
  return {
    sign: D.sign({ over: pref, name: city, under: `全${sts.length}駅 街力ランキング`, colors: lines.slice(0, 8).map(D.lineColor), left: go(west, '西のとなり'), right: go(east, '東のとなり') }),
    town: D.streetscape([sts.slice().sort((a, b) => a.lng - b.lng)], { title: `${city}の街なみ`, sub: '西から東へ、駅をならべました。気になる駅は押してみて。', color: D.townColor(`${city}_${pref}`) }),
    next: D.nextCards('となりの街ものぞいてみる', near.filter((a) => guides.area[a.k]).map((a) => D.areaCard(a)))
      + D.nextCards(`${city}を走る路線`, lines.filter((l) => guides.line[l]).slice(0, 12).map((l) => ({ ...D.lineCard(l), tag: `この街に${ls[l]}駅` }))),
  };
}
app.get('/area/:pref/:city', pageLimiter, (req, res) => {
  try {
    const { pref, city } = req.params;
    const sts = stationsOfArea(pref, city);
    if (!sts.length) return res.status(404).send(pageShell('見つかりません｜街巡-まちめぐ-', '', D.lost('ページが見つかりませんでした', '駅名や路線名、街の名前で探せます。')));
    listPage(req, res, {
      title: `${city}（${pref}）の栄えている駅・便利な駅ランキング｜街力順・全${sts.length}駅｜街巡-まちめぐ-`,
      h1: `${city}の駅 街力ランキング`,
      lead: `${esc(pref)}${esc(city)}にある全${sts.length}駅を、駅から500m以内のお店や施設から計算した「街力」（1,000点満点）で並べました。`,
      stations: sts, canonical: areaUrl(pref, city), guide: guides.area[`${city}_${pref}`], guideTitle: `${city}はどんな街？`, region: regionOfPref(pref),
      noindex: sts.length < 2, // ★v47：駅が1つだけの市区町村は、駅ページとほぼ同じ中身なので検索に出さない
      crumbs: `<a href="/">街巡-まちめぐ-</a> › <a href="${prefUrl(pref)}">${esc(pref)}</a> › ${esc(city)}`,
      key: `a${city}_${pref}`, short: city, color: D.townColor(`${city}_${pref}`), skip: [city.replace(/[市区町村]$/, '')],
      ..._areaParts(pref, city, sts),
      badge: sts.length >= 5 ? `アプリで${esc(city)}の${sts.length}駅にチェックインすると「${esc(city)}のエリア制覇」バッジ（3割で銅・6割で銀・全駅で金）。` : '',
    });
  } catch (e) { console.error('[v17] 市区町村ページ失敗:', e.message); res.status(500).send('ただいま表示できません'); }
});


// ═══════════════════════════════════════════════════════════════
// ★v18：ランキングページ /ranking と /ranking/種類
//   「飲食店が多い駅」「古い駅」など、紹介されやすい切り口で全国TOP100
// ═══════════════════════════════════════════════════════════════
const RANKINGS = {
  machiryoku: { t: '街力が高い駅', d: '駅から500m以内のお店や施設から計算した街力（1,000点満点）', v: (st, s) => s.score, f: (v) => `${v}点` },
  food:       { t: '飲食店が多い駅', d: '駅から500m以内の飲食店の数', v: (st, s) => ((s.details || {})['飲食'] || {}).count || 0, f: (v) => `${v.toLocaleString()}店` },
  shop:       { t: 'お店（商業）が多い駅', d: '駅から500m以内の商業施設の数', v: (st, s) => ((s.details || {})['商業'] || {}).count || 0, f: (v) => `${v.toLocaleString()}店` },
  life:       { t: '生活施設が多い駅', d: '駅から500m以内のスーパー・銀行・公共施設など生活施設の数', v: (st, s) => ((s.details || {})['生活'] || {}).count || 0, f: (v) => `${v.toLocaleString()}件` },
  medical:    { t: '病院・クリニックが多い駅', d: '駅から500m以内の医療施設の数', v: (st, s) => ((s.details || {})['医療'] || {}).count || 0, f: (v) => `${v.toLocaleString()}件` },
  sights:     { t: '名所・名施設が近い駅', d: '駅から800m以内にある大学・大きな公園・名刹・美術館・ランドマーク', v: (st, s) => { const b = (s.details || {})['ボーナス'] || {}; return (b.raw || b.pts || 0) * 1000 + (b.count || 0); }, f: (v, st) => `${((((scoreOf(st.id) || {}).details || {})['ボーナス'] || {}).count || 0)}か所` },
  riders:     { t: '利用者が多い駅', d: '1日の利用者数', v: (st) => ridersNum((textOf(st.id) || {}).riders), f: (v, st) => esc((textOf(st.id) || {}).riders || '') },
  oldest:     { t: '開業が古い駅', d: '開業した年', v: (st) => { const y = yearNum((textOf(st.id) || {}).opened); return y ? -y : -99999; }, f: (v) => `${-v}年開業` },
};
const RANK_LOOK = { machiryoku: ['🏙️', '#F26B3A'], food: ['🍜', '#E8506A'], shop: ['🛍️', '#8C6CD8'], life: ['🛒', '#2F8CC6'], medical: ['🏥', '#1FA3A3'], sights: ['⛩️', '#E3A21A'], riders: ['🚃', '#4FA877'], oldest: ['🕰️', '#A0714F'] };
const _rankCache = new Map();
function rankingRows(kind) {
  const c = _rankCache.get(kind);
  if (c && c.builtAt === scoresCache.builtAt && c.tv === stationText.version) return c.rows;
  const R = RANKINGS[kind];
  const rows = STATIONS.map((st) => [st, scoreOf(st.id)]).filter(([, s]) => s)
    .map(([st, s]) => [st, s, R.v(st, s)]).filter(([, , v]) => v > -99999 && v !== 0)
    .sort((a, b) => b[2] - a[2]).slice(0, 100);
  _rankCache.set(kind, { rows, builtAt: scoresCache.builtAt, tv: stationText.version });
  return rows;
}
function rankingUrl(kind) { return `${SITE}/ranking/${kind}`; }

app.get('/ranking', pageLimiter, (req, res) => {
  try {
    const ua = req.get('user-agent') || '';
    const body = `<p class="crumbs"><a href="/">街巡-まちめぐ-</a> › ランキング</p>
<section><h2>どの一番が気になる？</h2><div class="rkcs">${Object.entries(RANKINGS).map(([k, R]) => {
  const top = rankingRows(k).slice(0, 3);
  return `<a class="rkc" href="${rankingUrl(k)}" style="${D.themeVars(RANK_LOOK[k][1])}"><span class="rke" aria-hidden="true">${RANK_LOOK[k][0]}</span><b class="phr">${D.phr(R.t)}</b><span class="rk1">1位 <strong>${esc(top[0] ? top[0][0].name : '')}</strong></span><small>${top.slice(1).map(([st], i) => `<span>${i + 2}位 ${esc(st.name)}</span>`).join('')}</small></a>`;
}).join('')}</div>${notesBelow('駅のまわりのお店や施設、利用者数、開業年から、全国の駅を並べました。')}</section>
${_inviteHtml(ua, 'ランキングの駅にも、5分立ち止まればカードが1枚（無料）')}`;
    const hero = `<div class="sgw">${D.sign({ over: '全国8,981駅', name: 'ランキング', under: '8つの「いちばん」' })}</div>`;
    res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'public, no-cache');
    res.send(pageShell('全国8,981駅 ランキング（街力・飲食店・利用者数・開業年）｜街巡-まちめぐ-', '飲食店が多い駅、生活施設が多い駅、名所が近い駅、開業が古い駅など、全国8,981駅のランキング。', body, `${SITE}/ranking`, hero, ua, '', { noScene: true }));
  } catch (e) { console.error('[v18] ランキング一覧失敗:', e.message); res.status(500).send('ただいま表示できません'); }
});

app.get('/ranking/:kind', pageLimiter, (req, res) => {
  try {
    const R = RANKINGS[req.params.kind];
    if (!R) return res.status(404).send(pageShell('見つかりません｜街巡-まちめぐ-', '', D.lost('ランキングが見つかりませんでした', '下のボタンから一覧へ行けます。')));
    const ua = req.get('user-agent') || '';
    const rows = rankingRows(req.params.kind);
    const kind = req.params.kind, ks = Object.keys(RANKINGS), ki = ks.indexOf(kind);
    const side = (k, t) => ({ href: rankingUrl(k), t: RANKINGS[k].t, s: t });
    const unit = (x) => { const m = String(x).match(/^([\d,.]+)(.*)$/); return m ? [m[1], m[2]] : [x, '']; };
    const others = ks.filter((k) => k !== kind).map((k) => { const t = rankingRows(k)[0]; return { href: rankingUrl(k), color: RANK_LOOK[k][1], over: `${RANK_LOOK[k][0]} 全国TOP100`, name: RANKINGS[k].t, hook: t ? `1位は${t[0].name}。${_hook1(t[0])}` : '', tag: '' }; });
    const body = `<p class="crumbs"><a href="/">街巡-まちめぐ-</a> › <a href="/ranking">ランキング</a> › ${esc(R.t)}</p>
<section>${D.h2two(R.t, 'TOP100')}${topLine(rows.slice(0, 3).map(([st, x, v]) => [st, unit(R.f(v, st)).join('')]))}${D.rankList(rows.map(([st, s, v]) => { const [a, b] = unit(R.f(v, st)); return { href: stationUrl(st), name: st.name, sub: st.pref, rank: s.rank, val: a, unit: b, hook: _hook1(st), what: R.t }; }), 20)}${notesBelow(`${esc(R.d)}で、全国8,981駅を並べました。${kind === 'sights' ? '大きな名所ほど点が高く、その合計が多い順。か所の数の順ではありません。' : ''}`)}</section>
${D.nextCards('ほかの「いちばん」も見る', others)}
${_inviteHtml(ua, 'ランキングの駅にも、5分立ち止まればカードが1枚（無料）')}`;
    const color = RANK_LOOK[kind][1];
    const hero = `<div class="sgw">${D.sign({ over: `${RANK_LOOK[kind][0]} 全国`, name: R.t, under: 'TOP100', left: side(ks[(ki + ks.length - 1) % ks.length], '前のランキング'), right: side(ks[(ki + 1) % ks.length], '次のランキング') })}</div>`;
    const top3 = rows.slice(0, 3).map(([st]) => st.name).join('・');
    res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'public, no-cache');
    // ★v30：順位つき一覧の印（上位20駅）
    const itemLd = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: `${R.t} 全国ランキング`, itemListElement: rows.slice(0, 20).map(([st], i) => ({ '@type': 'ListItem', position: i + 1, name: `${ekiName(st.name)}`, url: stationUrl(st) })) })}</script>`;
    res.send(pageShell(req.params.kind === 'machiryoku' ? '栄えている駅・便利な駅 全国ランキングTOP100（街力）｜街巡-まちめぐ-' : `${R.t} 全国ランキングTOP100｜街巡-まちめぐ-`, `${R.d}で全国8,981駅を比べたランキング。1位〜3位は${top3}。`, body, rankingUrl(req.params.kind), hero, ua, itemLd, { noScene: true, theme: D.themeVars(color) }));
  } catch (e) { console.error('[v18] ランキング失敗:', e.message); res.status(500).send('ただいま表示できません'); }
});


// ═══════════════════════════════════════════════════════════════
// ★v24：「今いる場所の近くの駅」 /near?lat=..&lng=..
//   ・スマホのブラウザで位置を1回だけ取って、近い駅を8つ並べる
//   ・★位置は小数3桁（約100m）に丸めてから送る。サーバは保存しない・ログにも出さない
//   ・検索エンジンには載せない（noindex）
// ═══════════════════════════════════════════════════════════════
const NEAR_BUTTON = `<div class="nearbox"><button type="button" id="nearbtn" class="nearbtn"><span aria-hidden="true">📍</span> 今いる場所の近くの駅を見る</button><p class="note" id="nearmsg" style="margin:8px 0 0">位置情報は近くの駅を探すためだけに使い、保存しません。</p></div>
<script>(function(){var b=document.getElementById('nearbtn'),m=document.getElementById('nearmsg');if(!b)return;
b.addEventListener('click',function(){if(!navigator.geolocation){m.textContent='この端末では位置情報が使えません。駅名で探してください。';return;}
b.disabled=true;m.textContent='現在地を確認しています…';
navigator.geolocation.getCurrentPosition(function(p){location.href='/near?lat='+p.coords.latitude.toFixed(3)+'&lng='+p.coords.longitude.toFixed(3);},
function(){b.disabled=false;m.textContent='位置情報を使えませんでした。ブラウザの設定で許可するか、駅名で探してください。';},{enableHighAccuracy:false,timeout:10000,maximumAge:300000});});})();</script>`;

app.get('/near', pageLimiter, (req, res) => {
  try {
    const lat = Number(req.query.lat), lng = Number(req.query.lng);
    const ua = req.get('user-agent') || '';
    let body;
    if (!isFinite(lat) || !isFinite(lng) || lat < 20 || lat > 46 || lng < 122 || lng > 154) {
      body = `<section style="margin-top:14px"><h1 style="font-size:24px">近くの駅</h1><p class="note">場所がわかりませんでした。駅名で探してください。</p>
<form class="find" action="/search" method="get"><input type="search" name="q" placeholder="駅名（例：東陽町）" aria-label="駅名"><button type="submit">調べる</button></form></section>`;
    } else {
      const list = STATIONS.filter((st) => Math.abs(st.lat - lat) < 0.2 && Math.abs(st.lng - lng) < 0.25)
        .map((st) => [st, distM(lat, lng, st.lat, st.lng)]).sort((a, b) => a[1] - b[1]).slice(0, 8);
      const rows = list.length ? D.rowList(list.map(([st, d]) => { const s = scoreOf(st.id) || { score: 0, rank: 'D' }; return { href: stationUrl(st), left: d < 1000 ? `${Math.round(d / 10) * 10}<br>m` : `${(d / 1000).toFixed(1)}<br>km`, name: st.name, sub: st.pref, hook: _hook1(st), rank: s.rank, val: s.score }; })) : '';
      const first = list[0] && list[0][1] <= 500
        ? `<p class="note">${esc(ekiName(list[0][0].name))}から${Math.round(list[0][1] / 10) * 10}m。アプリなら、あと5分ここにいれば${esc(list[0][0].name)}のカードが1枚もらえる距離です。</p>` : '';
      body = `<p class="crumbs"><a href="/">街巡-まちめぐ-</a> › 近くの駅</p>
<section style="margin-top:14px"><h1 style="font-size:clamp(24px,5.6vw,32px);font-weight:900;margin:0 0 8px">今いる場所の近くの駅</h1>${first}
${rows ? rows : '<p class="note">近くに駅が見つかりませんでした。</p>'}</section>
<section class="invite"><img class="icon" src="/logo192.png" alt="街巡-まちめぐ- のアイコン"><h2>街巡-まちめぐ-</h2><p class="pitch">駅から500m以内で5分立ち止まると、その街のカードが1枚（無料）</p>${storeBadges(ua, 46)}${MORE_LINK}${EVENING_SVG}</section>`;
    }
    res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'no-store'); res.set('X-Robots-Tag', 'noindex');
    res.send(pageShell('今いる場所の近くの駅｜街巡-まちめぐ-', '今いる場所の近くの駅と、その街力。', body, null, '', ua, '<meta name="robots" content="noindex">'));
  } catch (e) { console.error('[v24] 近くの駅 失敗'); res.status(500).send('ただいま表示できません'); }
});


// ═══════════════════════════════════════════════════════════════
// ★v25：都道府県ページ /pref/東京都
//   要約・街力TOP30・市区町村・路線・（全駅の一覧は /search?pref=）
// ═══════════════════════════════════════════════════════════════
function prefUrl(p) { return `${SITE}/pref/${encodeURIComponent(p)}`; }
app.get('/pref/:pref', pageLimiter, (req, res) => {
  try {
    const p = req.params.pref;
    if (!PREFS.includes(p)) return res.status(404).send(pageShell('見つかりません｜街巡-まちめぐ-', '', D.lost('ページが見つかりませんでした', '駅名や路線名、街の名前で探せます。')));
    const ua = req.get('user-agent') || '';
    const rows = STATIONS.filter((st) => st.pref === p).map((st) => [st, scoreOf(st.id) || { score: 0, rank: 'D', details: {} }])
      .sort((a, b) => b[1].score - a[1].score);
    const n = rows.length;
    const avg = n ? Math.round(rows.reduce((a, [, s]) => a + s.score, 0) / n) : 0;
    const cnt = { S: 0, A: 0, B: 0, C: 0, D: 0 }; rows.forEach(([, s]) => { cnt[s.rank] = (cnt[s.rank] || 0) + 1; });
    const cities = {}; const lines = {};
    rows.forEach(([st]) => { const c = (textOf(st.id) || {}).location; if (c) cities[c] = (cities[c] || 0) + 1; (st.lines || []).forEach((l) => { lines[l] = (lines[l] || 0) + 1; }); });
    const oldest = rows.map(([st]) => [st, yearNum((textOf(st.id) || {}).opened)]).filter(([, y]) => y).sort((a, b) => a[1] - b[1])[0];
    const cityChips = Object.entries(cities).sort((a, b) => b[1] - a[1]).map(([c, k]) => `<a href="${areaUrl(p, c)}">${esc(c)}（${k}）</a>`).join('');
    const lineChips = Object.entries(lines).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([l, k]) => `<a href="${lineUrl(l)}"><i class="lc" style="background:${D.lineColor(l)}"></i>${esc(l)}</a>`).join('');
    const pi = PREFS.indexOf(p); const go = (x, t) => x && { href: prefUrl(x), t: x, s: t };
    const color = D.townColor(`p${p}`);
    const foodTop = rows.slice().sort((a, b) => (((b[1].details || {})['飲食'] || {}).count || 0) - (((a[1].details || {})['飲食'] || {}).count || 0))[0];
    const areaCards = Object.entries(cities).sort((a, b) => b[1] - a[1]).filter(([c, k]) => k >= 2 && guides.area[`${c}_${p}`]).slice(0, 14).map(([c, k]) => D.areaCard({ city: c, pref: p, n: k }, `${k}駅の街`)).map((c) => ({ ...c, tag: '' }));
    const lineCards = Object.entries(lines).sort((a, b) => b[1] - a[1]).filter(([l]) => guides.line[l]).slice(0, 14).map(([l, k]) => ({ ...D.lineCard(l), tag: `${p}に${k}駅` }));
    const body = `<p class="crumbs"><a href="/">街巡-まちめぐ-</a> › ${esc(p)}</p>
${guides.pref[p] ? D.story({ key: p, title: `${p}はどんなところ？`, text: guides.pref[p], stations: rows.map(([st]) => st), skip: ['多摩川', '秋川', '富士山', '石鎚山', '八郎潟'] }) : ''}
${D.nextCards('どの街から歩く？', areaCards)}
${D.streetscape([rows.slice(0, 40).map(([st]) => st).sort((a, b) => a.lng - b.lng)], { title: `${p}の街なみ`, sub: `街力の高い${Math.min(40, n)}駅を、西から東へならべました。`, color })}
<section>${D.h2two(p, `街力TOP${Math.min(100, n)}`)}${topLine(rows.map(([st, x]) => [st, `街力${x.score}点`]))}${D.rankList(rows.slice(0, 100).map(([st, s]) => ({ href: stationUrl(st), name: st.name, sub: (textOf(st.id) || {}).location || '', rank: s.rank, val: s.score, unit: '点', hook: _hook1(st) })))}<p class="chips" style="margin-top:14px;text-align:center"><a href="/search?pref=${encodeURIComponent(p)}">${esc(p)}の全${n}駅を見る</a></p></section>
${D.stats([{ k: '駅の数', v: n, u: '駅' }, { k: '街力の平均', v: avg, u: '点' },
      foodTop ? { k: '飲食店がいちばん多い', v: ((((foodTop[1].details || {})['飲食'] || {}).count) || 0).toLocaleString(), u: '店', n: ekiName(foodTop[0].name), href: stationUrl(foodTop[0]) } : null,
      oldest ? { k: 'いちばん古い', v: oldest[1], u: '年', n: ekiName(oldest[0].name), href: stationUrl(oldest[0]) } : null], cnt)}
${notesBelow(`${esc(p)}にある全${n}駅を、駅から500m以内のお店や施設から計算した「街力」（1,000点満点）で比べました。`)}
${D.nextCards(`${p}を走る路線`, lineCards)}
<section><h2>市区町村から探す</h2><p class="chips">${cityChips}</p></section>
<section><h2>路線から探す</h2><p class="chips">${lineChips}</p></section>
${_inviteHtml(ua, `${esc(p)}の${n}駅、どこでも5分立ち止まればカードが1枚（無料）`)}`;
    const hero = `<div class="sgw">${D.sign({ over: REGION_BY_KEY[regionOfPref(p)].n, name: p, under: '栄えている駅・便利な駅ランキング', left: go(PREFS[pi - 1], '前の都道府県'), right: go(PREFS[pi + 1], '次の都道府県') })}</div>`;
    res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'public, no-cache');
    res.send(pageShell(`${p}の栄えている駅・便利な駅ランキング｜街力順・全${n}駅｜街巡-まちめぐ-`, `${guides.pref[p] ? aboutLead(guides.pref[p], 80) : ''}${p}の全${n}駅の街力ランキング。1位は${rows[0] ? rows[0][0].name : ''}。市区町村・路線からも探せます。`, body, prefUrl(p), hero, ua, regionMemo(regionOfPref(p)) + itemListLd(`${p}の栄えている駅・便利な駅ランキング`, rows.slice(0, 20).map(([st]) => st)), { noScene: true, theme: D.themeVars(color) }));
  } catch (e) { console.error('[v25] 都道府県ページ失敗:', e.message); res.status(500).send('ただいま表示できません'); }
});


// ═══════════════════════════════════════════════════════════════
// ★v26：特集 /feature/種類（駅コメントに書いてある駅だけ＝裏の取れたものだけ）
//   季節でトップの入口を切り替える（9〜11月 紅葉／12〜2月 温泉／3〜5月 桜／6〜8月 海）
// ═══════════════════════════════════════════════════════════════
// ═══ ★v32：地方（7つ）═══
const REGIONS = [
  { k: 'hokkaido-tohoku', n: '北海道・東北', a: 0, b: 7 },
  { k: 'kanto', n: '関東', a: 7, b: 14 },
  { k: 'chubu', n: '中部', a: 14, b: 23 },
  { k: 'kinki', n: '近畿', a: 23, b: 30 },
  { k: 'chugoku', n: '中国', a: 30, b: 35 },
  { k: 'shikoku', n: '四国', a: 35, b: 39 },
  { k: 'kyushu', n: '九州・沖縄', a: 39, b: 47 },
];
const REGION_BY_KEY = Object.fromEntries(REGIONS.map((r) => [r.k, r]));
function regionOfPref(pref) {
  const i = PREFS.indexOf(pref);
  const r = REGIONS.find((x) => i >= x.a && i < x.b);
  return r ? r.k : 'kanto';
}
const _PREF_EN = ['hokkaido','aomori','iwate','miyagi','akita','yamagata','fukushima','ibaraki','tochigi','gunma','saitama','chiba','tokyo','kanagawa','niigata','toyama','ishikawa','fukui','yamanashi','nagano','gifu','shizuoka','aichi','mie','shiga','kyoto','osaka','hyogo','nara','wakayama','tottori','shimane','okayama','hiroshima','yamaguchi','tokushima','kagawa','ehime','kochi','fukuoka','saga','nagasaki','kumamoto','oita','miyazaki','kagoshima','okinawa'];
function _cookie(req, name) {
  const m = String(req.headers.cookie || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[1]) : '';
}
// ★v72：ページを見た人のブラウザに、そのページの地方を覚えてもらう（ページは共有で覚えさせているので、Set-Cookie でなく画面側で）
function regionMemo(k) { return REGION_BY_KEY[k] ? `<script>document.cookie='mm_region_auto=${k};path=/;max-age=7776000;samesite=lax;secure'</script>` : ''; }
// 見に来た人の地方：①?r=（タブ）→②自分で選んだタブ→③最後に見た駅の地方→④Cloudflare の位置ヘッダー（いまは届かない）→⑤関東
function regionOfReq(req, res) {
  const q = String((req.query || {}).r || '');
  if (REGION_BY_KEY[q]) {
    if (res) res.append('Set-Cookie', `mm_region=${q}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`);
    return q;
  }
  const c = _cookie(req, 'mm_region');
  if (REGION_BY_KEY[c]) return c;
  const auto = _cookie(req, 'mm_region_auto');   // ★v72：最後に見た駅・街の地方
  if (REGION_BY_KEY[auto]) return auto;
  const code = String(req.headers['cf-region-code'] || '').replace(/^JP-/i, '');
  const n = Number(code);
  if (n >= 1 && n <= 47 && String(req.headers['cf-ipcountry'] || 'JP').toUpperCase() === 'JP') return regionOfPref(PREFS[n - 1]);
  const name = String(req.headers['cf-region'] || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const i = _PREF_EN.findIndex((e) => name.includes(e));
  if (i >= 0) return regionOfPref(PREFS[i]);
  return 'kanto';
}
// ★v36：トップの見本3駅（地方ごと）。[駅ID, 札, 見せるひとこと（駅コメントそのまま）]
const SAMPLES = {
  'hokkaido-tohoku': [['南平岸_北海道', '意外な一面', '水曜どうでしょうの聖地'], ['平泉_岩手県', '歴史の街', '中尊寺金色堂、奥州藤原の栄華'], ['円山公園_北海道', 'おしゃれな街', '円山エリアのカフェ街']],
  kanto: [['祖師ヶ谷大蔵_東京都', '意外な一面', '円谷プロ発祥・特撮の聖地'], ['鎌倉_神奈川県', '歴史の街', '源頼朝が開いた武家の都'], ['代官山_東京都', 'おしゃれな街', '大人の隠れ家カフェ＆セレクトショップ']],
  chubu: [['中津川_岐阜県', '意外な一面', '栗きんとん発祥の地'], ['高山_岐阜県', '歴史の街', '高山陣屋は現存唯一の代官所'], ['覚王山_愛知県', 'おしゃれな街', '覚王山アパートの雑貨']],
  kinki: [['千林_大阪府', '意外な一面', 'ダイエー1号店発祥の地'], ['祇園四条_京都府', '歴史の街', '南座の顔見世興行'], ['元町_兵庫県', 'おしゃれな街', '海岸通のレトロビル']],
  chugoku: [['児島_岡山県', '意外な一面', '国産ジーンズ発祥の地'], ['倉敷_岡山県', '歴史の街', '美観地区の白壁なまこ壁'], ['本通_広島県', 'おしゃれな街', 'うらぶくろ商店街の個性派']],
  shikoku: [['丸亀_香川県', '意外な一面', '丸亀城、日本一高い石垣'], ['道後温泉_愛媛県', '歴史の街', '坊っちゃんカラクリ時計'], ['瓦町_香川県', 'おしゃれな街', '常磐街の商店街']],
  kyushu: [['門司港_福岡県', '意外な一面', '焼きカレーの香る港'], ['太宰府_福岡県', '歴史の街', '学問の神、門前駅'], ['薬院_福岡県', 'おしゃれな街', 'カフェ文化の発信地']],
};

function regionTabs(cur, basePath) {
  return `<p class="rtabs">${REGIONS.map((r) => `<a rel="nofollow" href="${basePath}?r=${r.k}"${r.k === cur ? ' class="on"' : ''}>${esc(r.n)}</a>`).join('')}</p>`;
}
// ★v32：特集の厳選リスト（features_curated.json）。無ければ駅コメントだけで今までどおり。
const CURATED = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'features_curated.json'), 'utf8')); }
  catch (e) { console.warn('[v32] features_curated.json なし（特集は駅コメントだけ）'); return {}; }
})();

// ★v44：特集の写真（feature_photos.json・キーは「駅ID|名所名」）。無ければ写真なし
const FEATURE_PHOTOS = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'feature_photos.json'), 'utf8')).photos || {}; }
  catch (e) { console.warn('[v44] feature_photos.json なし（特集は写真なし）'); return {}; }
})();
// ★v77：名所ごとの2〜3行の話（feature_texts.json・キーは「特集|駅ID|名所名」）。無ければひとことだけ
const FEATURE_TEXTS = (() => {
  try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'feature_texts.json'), 'utf8')).text || {}; }
  catch (e) { console.warn('[v77] feature_texts.json なし（名所はひとことだけ）'); return {}; }
})();
function featureNote(k, st, e) {
  const t = FEATURE_TEXTS[`${k}|${st.id}|${e.spot}`];
  return `<p class="fnote${t ? ' fhd' : ''}">${esc(e.note)}</p>${t ? `<p class="fstory">${esc(t)}</p>` : ''}`;
}
const SPOT_FILES = (() => { try { return new Set(fs.readdirSync(path.join(__dirname, 'public', 'spot'))); } catch (e) { return new Set(); } })();
// ★v50：k＝特集の名前（momiji / sakura …）。特集ごとの写真があれば先に使う
function featurePhoto(st, e, k) {
  // ★v59：厳選だけの特集（登山口）は、その特集専用の写真だけ使う（高尾山に紅葉特集の写真が出ないように）
  const strict = k && FEATURES[k] && FEATURES[k].only;
  const p = (k && FEATURE_PHOTOS[`${k}:${st.id}|${e.spot}`]) || (strict ? null : FEATURE_PHOTOS[`${st.id}|${e.spot}`]);
  if (!p || !/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(p.src || '')) return '';
  const own = `${require('crypto').createHash('md5').update(p.src).digest('hex')}.webp`;   // ★v79：うちのサーバーに置いた写真（public/spot）。無いときだけ外の写真
  const src = SPOT_FILES.has(own) ? `/spot/${own}` : p.src;
  const who = p.artist ? esc(p.artist) : '撮影者不明';
  const lic = p.licUrl ? `<a href="${esc(p.licUrl)}" target="_blank" rel="noopener nofollow">${esc(p.lic)}</a>` : esc(p.lic || '');
  return `<figure class="fph"><img src="${esc(src)}" width="${+p.w || 640}" height="${+p.h || 480}" alt="${esc(e.spot)}の写真" loading="lazy" decoding="async"><figcaption>写真：<a href="${esc(p.page)}" target="_blank" rel="noopener nofollow">${who}</a>／${lic}<span class="nb">（Wikimedia Commons）</span></figcaption></figure>`;
}

// ★v78（ともき 2026-12-26）：全部の特集を厳選だけに。駅のひとことの字で拾うと、馬喰横山（花火師の町）・桜島フェリー・桜通線まで名所として並んでいた
const FEATURES = {
  momiji:    { t: '紅葉が楽しめる駅', s: '秋', kw: ['紅葉', 'もみじ', 'イチョウ', '銀杏並木'], w: '紅葉・イチョウ', e: '🍁', curatedOnly: true },
  // ★v68：温泉は厳選だけ（curatedOnly）・名の知れた温泉地を先に（fame）
  onsen:     { t: '温泉がある駅', s: '冬', kw: ['温泉', '湯けむり', '足湯', '共同浴場'], w: '温泉', e: '♨️', curatedOnly: true, fame: true,
    lead: (where) => `${where}で、駅から歩いて行ける温泉地を選びました。温泉街・共同浴場・古くからの湯を中心にしていて、街なかのスーパー銭湯や日帰り施設は入れていません。歩く時間は目安です。営業時間や入浴料は、出かける前に地元の案内でご確認ください。` },
  sakura:    { t: '桜の名所がある駅', s: '春', kw: ['桜', 'さくら', '花見'], w: '桜', e: '🌸', curatedOnly: true },
  umi:       { t: '海が近い駅', s: '夏', kw: ['海水浴', 'ビーチ', '砂浜', '海岸'], w: '海', e: '🌊', curatedOnly: true },
  castle:    { t: 'お城が近い駅', s: '', kw: ['城跡', '城址', '天守', 'お城'], w: 'お城', e: '🏯', curatedOnly: true },
  shotengai: { t: '商店街が楽しい駅', s: '', kw: ['商店街', 'アーケード', '横丁'], w: '商店街・横丁', e: '🏮', curatedOnly: true },
  // ★v30：季節の入口を2本追加（駅コメントに書いてある駅だけ＝花火17駅・初詣143駅）
  hanabi:    { t: '花火大会がある駅', s: '夏', kw: ['花火'], w: '花火大会', e: '🎆', curatedOnly: true },
  // ★v68（ともき 2026-12-17 レビュー①）：初詣も厳選だけに。字で拾うと「神宮球場」「〜八幡宮へバスで」「駅名の由来」まで入っていた
  hatsumode: { t: '初詣に行きたい駅', s: '冬', kw: ['初詣', '神宮', '大社', '天満宮', '稲荷', '八幡宮'], w: '初詣の神社・お寺', e: '⛩️', curatedOnly: true, fame: true,
    lead: (where) => `${where}で、駅から歩いて行ける初詣の神社・お寺を選びました。三が日はとても混みあいます。参拝の時間や交通規制は、出かける前に各社寺の案内でご確認ください。` },
  // ★v59：登山口まで歩ける駅（厳選だけ・only）
  yama:      { t: '登山口まで歩ける駅', s: '', kw: [], w: '登山口', e: '⛰️', only: true,
    lead: (where) => `${where}で、駅から登山口まで歩いて行ける山を選びました。どれもバスやタクシーを使わず、駅からおおむね徒歩30分以内で登山口に着きます。歩く時間は目安です。登山道の状況は、出かける前に地元の案内でご確認ください。` },
  // ★v60：公園が近い駅（厳選だけ・only）
  koen:      { t: '公園が近い駅', s: '', kw: [], w: '公園', e: '🌳', only: true,
    lead: (where) => `${where}で、駅から歩いて行ける名園・歴史公園・大きな公園を選びました。どれも駅からおおむね徒歩15分以内で入口に着きます。歩く時間は目安です。開園時間や入園料は公式の案内でご確認ください。` },
};
const _featCache = new Map();
// 返り値：[駅, 点数, ひとこと, 厳選の情報 {spot, note, best} | null]
function featureRows(k, region) {
  const ck = `${k}|${region || ''}`;
  const c = _featCache.get(ck);
  if (c && c.tv === stationText.version && c.b === scoresCache.builtAt) return c.rows;
  const F = FEATURES[k];
  const inRegion = (st) => !region || regionOfPref(st.pref) === region;
  const rows = [], seen = new Set(), seenSpot = new Set();
  // ① 厳選（地方ごとの並び順のまま）
  const cur = CURATED[k] || {};
  for (const r of (region ? [region] : REGIONS.map((x) => x.k))) {
    for (const e of cur[r] || []) {
      const st = STATIONS_BY_ID.get(e.station);
      // ★v59：同じ駅から別の名所（土合→谷川岳・白毛門など）は両方載せる。重なりは「駅＋名所名」で判定
      const sk = `${e.station}|${e.spot}`;
      if (e.bus) continue; // ★v69：バスで行く名湯は別の欄（featureBusRows）
      if (!st || seenSpot.has(sk) || !inRegion(st)) continue;
      seenSpot.add(sk); seen.add(st.id);
      rows.push([st, scoreOf(st.id) || { score: 0, rank: 'D' }, `${e.spot}：${e.note}`, e]);
    }
  }
  // ② 駅コメントに出てくる駅（街力の高い順）。★v59：厳選だけの特集（only）は拾わない
  const more = [];
  for (const st of ((F.only || F.curatedOnly) ? [] : STATIONS)) {
    if (seen.has(st.id) || !inRegion(st)) continue;
    const t = textOf(st.id); if (!t || !Array.isArray(t.features)) continue;
    const hit = t.features.find((f) => F.kw.some((w) => f.includes(w)));
    if (hit) more.push([st, scoreOf(st.id) || { score: 0, rank: 'D' }, hit, null]);
  }
  more.sort((x, y) => y[1].score - x[1].score);
  // ★v33：選ぶのは厳選優先（地方は最大30）、並べる順番は★最寄り駅の街力の高い順
  // ★v63：厳選だけの特集（登山口・公園）は地方50まで（関東・近畿の公園50選）。ほかは今までどおり30
  // ★v68：fame の特集（温泉）は、名の知れた温泉地（fame:1）を先に、そのあとを街力順
  const fameOf = (r) => (r[3] && r[3].fame) || 2;
  const all = (region ? rows.concat(more).slice(0, 50) : rows.concat(more))
    .sort((x, y) => (F.fame ? fameOf(x) - fameOf(y) : 0) || y[1].score - x[1].score);
  _featCache.set(ck, { rows: all, tv: stationText.version, b: scoresCache.builtAt });
  return all;
}
// ★v69：駅から歩くには遠いが、駅前からバスで行ける名所（厳選の bus 付き）。名の知れたもの（fame:1）を先に、そのあと街力順
function featureBusRows(k, region) {
  const cur = CURATED[k] || {};
  const rows = [];
  for (const r of (region ? [region] : REGIONS.map((x) => x.k))) {
    for (const e of cur[r] || []) {
      if (!e.bus) continue;
      const st = STATIONS_BY_ID.get(e.station);
      if (!st || (region && regionOfPref(st.pref) !== region)) continue;
      rows.push([st, scoreOf(st.id) || { score: 0, rank: 'D' }, e]);
    }
  }
  return rows.sort((x, y) => ((x[2].fame || 2) - (y[2].fame || 2)) || y[1].score - x[1].score);
}
// ★v37：駅ID → その駅が入っている特集（厳選）の一覧
let _stFeat = null;
function stationFeats(id) {
  if (!_stFeat) {
    _stFeat = new Map();
    for (const [k, byR] of Object.entries(CURATED)) {
      if (!FEATURES[k] || typeof byR !== 'object') continue;
      for (const [r, list] of Object.entries(byR)) {
        for (const e of list || []) {
          if (!_stFeat.has(e.station)) _stFeat.set(e.station, []);
          _stFeat.get(e.station).push({ k, r, e });
        }
      }
    }
  }
  return _stFeat.get(id) || [];
}
function mapUrl(spot, pref) { return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${spot} ${pref}`)}`; }

// ★v60：特集の並び（今どきの順）。季節の特集は「いま見頃／もうすぐ始まる」ほど上、通年の特集は月ごとの点数
function _inFeatWin(k, m, d) {
  const hatsu = (m === 12 && d >= 20) || (m === 1 && d <= 15);
  switch (k) {
    case 'hatsumode': return hatsu;
    case 'hanabi': return m === 7 || (m === 8 && d <= 20);
    case 'momiji': return m >= 9 && m <= 11;
    case 'onsen': return (m === 12 || m <= 2) && !hatsu;
    case 'sakura': return m >= 3 && m <= 5;
    case 'umi': return m === 6 || (m === 8 && d >= 21);
    default: return null; // 通年の特集
  }
}
//                        1月 2月 3月 4月 5月 6月 7月 8月 9月 10月 11月 12月
const FEAT_MONTH_PTS = {
  yama:      [40, 40, 60, 85, 90, 70, 75, 70, 80, 95, 90, 45], // 春と秋の山歩き・夏山
  koen:      [45, 70, 85, 95, 90, 70, 50, 45, 65, 85, 85, 55], // 梅・桜・新緑と紅葉
  castle:    [70, 70, 75, 80, 75, 65, 65, 65, 70, 75, 75, 70],
  shotengai: [70, 60, 60, 60, 60, 70, 65, 65, 60, 60, 65, 85], // 年末の買い物・雨の日
};
function featureScore(k, now) {
  const base = new Date((now || Date.now()) + 9 * 3600 * 1000);
  const m0 = base.getUTCMonth() + 1, d0 = base.getUTCDate();
  if (_inFeatWin(k, m0, d0) === null) return (FEAT_MONTH_PTS[k] || [])[m0 - 1] || 60;
  // ★v60：花火は近ごろ秋（〜11月）も各地であるので、8/21〜11/30 は一番下に落とさず真ん中あたりに（ともき 2026-10-25）
  if (k === 'hanabi' && ((m0 === 8 && d0 >= 21) || (m0 >= 9 && m0 <= 11))) return 65;
  for (let i = 0; i <= 366; i++) {
    const t = new Date(base.getTime() + i * 86400000);
    if (_inFeatWin(k, t.getUTCMonth() + 1, t.getUTCDate())) return i === 0 ? 98 : 100 - i / 2; // 2日で1点ずつ下がる
  }
  return 0;
}
function otherFeatures(exceptKey, now) {
  const keys = Object.keys(FEATURES).filter((k) => k !== exceptKey);
  const sc = Object.fromEntries(keys.map((k) => [k, featureScore(k, now)]));
  return keys.sort((a, b) => sc[b] - sc[a]).map((k) => [k, FEATURES[k]]);
}
const FEAT_COLOR = { momiji: '#D9552B', sakura: '#E8809C', onsen: '#D96A4A', hatsumode: '#D8433B', hanabi: '#4B5FC4', umi: '#1E93C8', park: '#4FA877' };
function featureUrl(k, region) { return `${SITE}/feature/${k}${region ? `/${region}` : ''}`; }
function seasonKey() {
  const d = new Date(Date.now() + 9 * 3600 * 1000), m = d.getUTCMonth() + 1, day = d.getUTCDate();
  // ★v35：年末年始（12/20〜1/15）は初詣の特集
  if ((m === 12 && day >= 20) || (m === 1 && day <= 15)) return 'hatsumode';
  // ★v35：7/1〜8/20 は花火、それ以外の夏（6月・8月下旬）は海
  if (m === 7 || (m === 8 && day <= 20)) return 'hanabi';
  return m >= 9 && m <= 11 ? 'momiji' : (m === 12 || m <= 2) ? 'onsen' : m <= 5 ? 'sakura' : 'umi';
}
function seasonBlock(region) {
  const k = seasonKey(), F = FEATURES[k];
  const r = REGION_BY_KEY[region] ? region : 'kanto';
  const rows = featureRows(k, r);
  if (!rows.length) return '';
  const BL = k === 'hanabi' ? '開催' : '見頃';
  const nb = (x) => `<span class="nb">${x}</span>`;
  // ★v40：特集ページと同じ見せ方（名所名 → 最寄り駅 → 見頃）
  // ★v45：特集ページと同じ写真を右に（無ければ今までどおり）
  const pick = rows.slice(0, 3).map(([st, sc, hit, e]) => e
    ? `<li class="fi top${featurePhoto(st, e, k) ? ' hasph' : ''}"><div class="fn"><a href="${stationUrl(st)}"><b>${esc(e.spot)}</b></a><small>${esc(ekiName(st.name))}・${esc(st.pref)}</small></div>${featureNote(k, st, e)}${e.best ? `<p class="fmeta" style="margin-left:0"><span class="best">${BL} ${esc(e.best)}</span></p>` : ''}${featurePhoto(st, e, k)}</li>`
    : `<li class="fi"><div class="fn"><a href="${stationUrl(st)}"><b>${esc(st.name)}</b></a><small>${esc(st.pref)}</small></div><p class="fnote" style="margin-left:0">${esc(hit)}</p></li>`).join('');
  const others = otherFeatures(k).map(([kk, f]) => `<a href="${featureUrl(kk, r)}">${f.e} ${esc(f.t)}</a>`).join('');
  const hasCur = rows.some((x) => x[3]);
  return `<section><h2 class="fh2">${nb(`${F.e} ${F.s}の特集`)}${nb(`${esc(REGION_BY_KEY[r].n)}の${esc(hasCur ? F.w : F.t)}`)}</h2><div class="card"><ul class="list" style="padding:0">${pick}</ul><p style="margin:14px 0 0;text-align:center"><a class="fbtn big phr" href="${featureUrl(k, r)}">${hasCur ? D.phr(`駅から歩ける${F.w}${rows.length}選を見る`) : `${esc(F.t)}をすべて見る（${rows.length}駅）`}</a></p></div><p class="chips" style="margin-top:12px">${others}</p></section>`;
}
// ★v32：特集ページ。/feature/◯◯ は全国（地方への入口つき）、/feature/◯◯/kanto は地方別（最大30駅）
function featurePage(req, res, k, region) {
  const F = FEATURES[k];
  if (!F || (region && !REGION_BY_KEY[region])) return res.status(404).send(pageShell('見つかりません｜街巡-まちめぐ-', '', D.lost('ページが見つかりませんでした', '駅名や路線名、街の名前で探せます。')));
  const ua = req.get('user-agent') || '';
  const rows = featureRows(k, region || null);
  const R = region ? REGION_BY_KEY[region] : null;
  const where = R ? R.n : '全国';
  // ★v35：花火は「見頃」ではなく「開催」
  const BL = k === 'hanabi' ? '開催' : '見頃';
  const list = rows.slice(0, 150).map(([st, s, hit, e], i) => {
    const c = RANK_COLOR[s.rank] || '#888';
    // ★v34：公式サイトがあれば名所の名前をリンクに（別タブ・nofollow）
    const spotName = e && e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener nofollow"><b>${esc(e.spot)}</b></a>` : e ? `<b>${esc(e.spot)}</b>` : '';
    const title = e ? `${spotName}（${esc(ekiName(st.name))}）${e.access ? `<span class="acc">${esc(e.access)}</span>` : ''}` : `<a href="${stationUrl(st)}">${esc(st.name)}</a>`;
    const sub = e ? `${esc(e.note)}${e.best ? `<span class="best">${BL} ${esc(e.best)}</span>` : ''}` : esc(hit);
    if (e) {
      // ★v38：名所名 → 最寄り駅 → ひとこと → 見頃とボタン の4段
      const ph = featurePhoto(st, e, k);
      return `<li class="fi${ph ? ' hasph' : ''}"><div class="fh"><span class="no${i < 3 ? ' hi' : ''}">${i + 1}</span><div class="fn">${spotName}${e.access ? `<span class="acc">${esc(e.access)}</span>` : ''}<small><span class="rk" style="background:${c}">${esc(s.rank)}</span>${esc(ekiName(st.name))}・${esc(st.pref)}</small></div></div>
${featureNote(k, st, e)}
<p class="fmeta">${e.best ? `<span class="best">${BL} ${esc(e.best)}</span>` : ''}<a class="fbtn" href="${stationUrl(st)}">${esc(ekiName(st.name))}（街力 ${s.score}点）</a><a class="fbtn" href="${mapUrl(e.map || e.spot, st.pref)}" target="_blank" rel="noopener nofollow">📍 地図</a></p>${ph}</li>`;
    }
    return `<li><span class="no${i < 3 ? ' hi' : ''}">${i + 1}</span><span class="rk" style="background:${c}">${esc(s.rank)}</span>${title}<small>${esc(st.pref)}・${s.score}点</small><br><small style="margin:0">${sub}</small></li>`;
  }).join('');
  const tabs = `<p class="rtabs"><a href="${featureUrl(k)}"${!R ? ' class="on"' : ''}>全国</a>${REGIONS.map((x) => `<a href="${featureUrl(k, x.k)}"${R && R.k === x.k ? ' class="on"' : ''}>${esc(x.n)}</a>`).join('')}</p>`;
  const others = otherFeatures(k).map(([kk, f]) => `<a href="${featureUrl(kk, region)}">${f.e} ${esc(f.t)}</a>`).join('');
  const hasCur = rows.some((r) => r[3]);
  const lead = F.lead ? esc(F.lead(where)) : hasCur
    ? `${esc(where)}の${esc(F.w)}の名所を、駅から歩いて行けるところを中心に選び、最寄り駅といっしょに並べました。${rows.some((r) => r[3] && r[3].best) ? `${BL}は例年の目安です。${k === 'hanabi' ? '日程はその年の公式発表をご確認ください。' : ''}` : ''}`
    : `全国8,981駅の紹介コメントに${esc(F.w)}の話が出てくる駅を、${esc(where)}から選びました。`;
  // ★v33：並び順の断り（名所のおすすめ順ではない）
  const orderNote = F.fame
    ? `<p class="note" style="font-weight:700">※並びは、全国に名の知れた${k === 'onsen' ? '温泉地' : '社寺'}を先に、そのあとを最寄り駅の街力順（お店や施設の充実度）で並べたものです。</p>`
    : hasCur
    ? `<p class="note" style="font-weight:700">※並びは、厳選${R ? `${rows.length}選` : 'した名所'}を最寄り駅の街力順（お店や施設の充実度）で並べたものです。</p>`
    : '<p class="note" style="font-weight:700">※並びは、駅の街力順（お店や施設の充実度）です。</p>';
  // ★v69：駅から歩くには遠い名湯（バスで行く）。歩ける○選とは別の欄に、番号を付けずに並べる
  const busRows = featureBusRows(k, region || null);
  const busHtml = busRows.length ? `<h2 style="margin-top:26px">🚌 駅からバスで行く${esc(F.w)}</h2>
<p class="note">駅から歩くには遠いけれど、駅前から路線バスで行ける名の知れた${esc(F.w)}です。バスの時間は目安です。本数が少ない路線もあるので、時刻表を確かめてから出かけてください。</p>
<ul class="list">${busRows.map(([st, s, e]) => {
    const c = RANK_COLOR[s.rank] || '#888';
    const nm = e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener nofollow"><b>${esc(e.spot)}</b></a>` : `<b>${esc(e.spot)}</b>`;
    const ph = featurePhoto(st, e, k);
    return `<li class="fi${ph ? ' hasph' : ''}"><div class="fh"><span class="no">🚌</span><div class="fn">${nm}<span class="acc">${esc(e.bus)}</span><small><span class="rk" style="background:${c}">${esc(s.rank)}</span>${esc(ekiName(st.name))}・${esc(st.pref)}</small></div></div>
${featureNote(k, st, e)}
<p class="fmeta"><a class="fbtn" href="${stationUrl(st)}">${esc(ekiName(st.name))}（街力 ${s.score}点）</a><a class="fbtn" href="${mapUrl(e.map || e.spot, st.pref)}" target="_blank" rel="noopener nofollow">📍 地図</a></p>${ph}</li>`;
  }).join('')}</ul>` : '';
  const ri = R ? REGIONS.findIndex((x) => x.k === R.k) : -1; const rg = (i, t) => ({ href: featureUrl(k, REGIONS[(i + REGIONS.length) % REGIONS.length].k), t: REGIONS[(i + REGIONS.length) % REGIONS.length].n, s: t });
  const hero = `<div class="sgw">${D.sign({ over: `${F.e} ${where}`, name: hasCur && R ? F.w : F.t, under: hasCur && R ? `駅から歩ける${rows.length}選` : R ? `${rows.length}選` : '全国の一覧', left: R ? rg(ri - 1, 'となりの地方') : rg(0, '地方でしぼる'), right: R ? rg(ri + 1, 'となりの地方') : rg(1, '地方でしぼる') })}</div>`;
  const body = `<p class="crumbs"><a href="/">街巡-まちめぐ-</a> › <a href="${featureUrl(k)}">${esc(F.t)}</a>${R ? ` › ${esc(R.n)}` : ''}</p>
<section style="margin-top:18px"><p class="note">${lead}</p>
<ul class="list">${list || '<li>この地方はまだ準備中です。</li>'}</ul><div style="margin-top:14px">${orderNote.replace(' style="font-weight:700"', '')}</div>${hasCur ? '' : DATA_SRC_HTML}${busHtml}
<h2 style="margin-top:22px">ほかの地方を見る</h2>${tabs}</section>
<section><h2>ほかの特集</h2><p class="chips">${others}</p></section>
<section class="invite"><img class="icon" src="/logo192.png" alt="街巡-まちめぐ- のアイコン"><h2>街巡-まちめぐ-</h2><p class="pitch">行ってみたい駅に、5分立ち止まればカードが1枚（無料）</p>${storeBadges(ua, 46)}${MORE_LINK}${EVENING_SVG}</section>`;
  const top3 = rows.slice(0, 3).map(([st, , , e]) => e ? e.spot : st.name).join('・');
  // ★v37：題名に年（初詣は10月以降なら翌年）
  const jst = new Date(Date.now() + 9 * 3600 * 1000);
  const yr = jst.getUTCFullYear() + (k === 'hatsumode' && jst.getUTCMonth() >= 9 ? 1 : 0);
  const title = R
    ? (hasCur ? `【${yr}年】駅から歩ける${R.n}の${F.w}${rows.length}選｜最寄り駅${rows.some((r) => r[3] && r[3].best) ? `と${BL}` : 'つき'}｜街巡-まちめぐ-` : `${R.n}の${F.t}${rows.length}選｜街巡-まちめぐ-`)
    : `${F.t}（全国${rows.length}${(F.only || F.curatedOnly) ? 'か所' : '駅'}）｜街巡-まちめぐ-`;
  res.set('Content-Type', 'text/html; charset=utf-8'); res.set('Cache-Control', 'public, no-cache');
  const itemLd = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: title.split('｜')[0], itemListElement: rows.slice(0, 30).map(([st, , , e], i) => ({ '@type': 'ListItem', position: i + 1, name: e ? e.spot : `${ekiName(st.name)}`, url: stationUrl(st) })) }).replace(/</g, '\\u003c')}</script>`;
  res.send(pageShell(title, `${where}の${F.t}。${top3}など${rows.length}か所を最寄り駅つきで。`, body, featureUrl(k, region), hero, ua, itemLd, { noScene: true, theme: D.themeVars(FEAT_COLOR[k] || D.townColor(k)) }));
}
app.get('/feature/:k', pageLimiter, (req, res) => {
  try { featurePage(req, res, req.params.k, null); } catch (e) { console.error('[v32] 特集失敗:', e.message); res.status(500).send('ただいま表示できません'); }
});
app.get('/feature/:k/:region', pageLimiter, (req, res) => {
  try { featurePage(req, res, req.params.k, req.params.region); } catch (e) { console.error('[v32] 地方別特集失敗:', e.message); res.status(500).send('ただいま表示できません'); }
});

// 駅名の検索／県の一覧（同名駅が複数なら一覧、1駅ならその駅のページへ）
// ★v56：検索に使う路線名・市区町村名の一覧（駅マスタから作る。初回だけ作って覚えておく）
let _searchIdx = null;
function searchIndex() {
  if (_searchIdx && _searchIdx.n === STATIONS.length) return _searchIdx;
  const lines = new Map();   // 路線名 → 駅数
  const cities = new Map();  // 市区町村名 → Map(県 → 駅数)
  for (const st of STATIONS) {
    for (const l of (st.lines || [])) lines.set(l, (lines.get(l) || 0) + 1);
    const c = (textOf(st.id) || {}).location;
    if (c) { if (!cities.has(c)) cities.set(c, new Map()); const m = cities.get(c); m.set(st.pref, (m.get(st.pref) || 0) + 1); }
  }
  _searchIdx = { n: STATIONS.length, lines, cities };
  return _searchIdx;
}
// 「県」「府」「都」を付けずに打っても県のページへ（例：静岡→静岡県）。ただし同じ名前の駅があれば駅が先。
function prefOfQuery(q) {
  if (PREFS.includes(q)) return q;
  const c = PREFS.filter((p) => p.replace(/[都府県]$/, '') === q);
  return c.length === 1 ? c[0] : null;
}

// 駅名・路線名・市区町村の検索／県の一覧
//   1) 駅名ぴったり1駅 → 駅ページ  2) 路線名ぴったり → 路線ランキング  3) 県名 → 県のページ
//   4) 市区町村名ぴったり（1県だけ）→ 市区町村ページ  5) それ以外は候補を一覧
app.get('/search', pageLimiter, (req, res) => {
  try {
    const q = String(req.query.q || '').trim().replace(/\s+/g, '').replace(/駅$/, '').slice(0, 30);
    const pref = String(req.query.pref || '').trim();
    let hits = [];
    let title = '';
    let lineHits = [];
    let cityHits = [];
    if (pref && PREFS.includes(pref)) {
      hits = STATIONS.filter((st) => st.pref === pref).map((st) => [st, scoreOf(st.id)])
        .sort((a, b) => ((b[1] && b[1].score) || 0) - ((a[1] && a[1].score) || 0));
      title = `${pref}の駅（街力順）`;
    } else if (q) {
      const exact = STATIONS.filter((st) => st.name === q);
      if (exact.length === 1) return res.redirect(302, stationUrl(exact[0]));
      const idx = searchIndex();
      if (!exact.length) {
        if (idx.lines.has(q)) return res.redirect(302, lineUrl(q));
        if (!q.endsWith('線') && idx.lines.has(q + '線')) return res.redirect(302, lineUrl(q + '線'));
        const pq = prefOfQuery(q);
        if (pq) return res.redirect(302, prefUrl(pq));
        const cm = idx.cities.get(q);
        if (cm && cm.size === 1) return res.redirect(302, areaUrl([...cm.keys()][0], q));
      }
      const qn = q.replace(/線$/, '');
      lineHits = [...idx.lines.entries()].filter(([l]) => l.includes(qn)).sort((a, b) => b[1] - a[1]).slice(0, 30);
      for (const [c, m] of idx.cities) if (c.includes(q)) for (const [p, n] of m) cityHits.push([p, c, n]);
      cityHits = cityHits.sort((a, b) => b[2] - a[2]).slice(0, 30);
      hits = (exact.length ? exact : STATIONS.filter((st) => st.name.includes(q) || (STATION_YOMI[st.id] || '').startsWith(q)))
        .slice(0, 100).map((st) => [st, scoreOf(st.id)]);
      title = `「${q}」の検索結果`;
    }
    let cityLinks = '';
    if (pref && PREFS.includes(pref)) {
      const cc = {}; hits.forEach(([st]) => { const c = (textOf(st.id) || {}).location; if (c) cc[c] = (cc[c] || 0) + 1; });
      cityLinks = `<p class="chips" style="margin:14px 0 0">${Object.entries(cc).sort((a, b) => b[1] - a[1]).map(([c, k]) => `<a href="${areaUrl(pref, c)}">${esc(c)}（${k}）</a>`).join('')}</p>`;
    }
    const lineBlock = lineHits.length ? `<h2 style="margin:26px 0 10px">路線</h2><p class="chips" style="margin:0">${lineHits.map(([l, n]) => `<a href="${lineUrl(l)}"><i class="lc" style="background:${D.lineColor(l)}"></i>${esc(l)}（${n}駅）</a>`).join('')}</p>` : '';
    const cityBlock = cityHits.length ? `<h2 style="margin:26px 0 10px">市区町村</h2><p class="chips" style="margin:0">${cityHits.map(([p, c, n]) => `<a href="${areaUrl(p, c)}">${esc(c)}<small>（${esc(p)}・${n}駅）</small></a>`).join('')}</p>` : '';
    const list = hits.length ? D.rowList(hits.map(([st, s]) => ({ href: stationUrl(st), name: st.name, sub: `${st.pref}${pref ? '・' + ((textOf(st.id) || {}).location || '') : ''}`.replace(/^.*・(?=.)/, pref ? '' : '$&'), hook: _hook1(st), rank: (s || {}).rank || 'D', val: (s || {}).score || 0 }))) : '';
    const stationBlock = list ? `${q && (lineBlock || cityBlock) ? '<h2 style="margin:26px 0 0">駅</h2>' : ''}<div style="margin-top:14px">${list}</div>` : '';
    const nothing = q && !list && !lineBlock && !cityBlock ? '<p class="note" style="margin-top:12px">見つかりませんでした。ひらがなや、駅名・路線名の一部でも探せます。</p>' : '';
    const body = `<p class="crumbs"><a href="/">街巡-まちめぐ-</a> › ${esc(title || '駅を調べる')}</p><section style="margin-top:14px"><h1 style="font-size:clamp(22px,5.4vw,30px);font-weight:900;margin:0 0 12px">${esc(title || '駅を調べる')}</h1>
${!q && !pref ? NEAR_BUTTON + '<div style="height:14px"></div>' : ''}<form class="find" action="/search" method="get"><input type="search" name="q" value="${esc(q)}" placeholder="駅名・路線名・市区町村" aria-label="駅名・路線名・市区町村"><button type="submit">調べる</button></form>
${cityLinks}${lineBlock}${cityBlock}${stationBlock}${nothing}</section>`;
    res.set('Content-Type', 'text/html; charset=utf-8');
    res.send(pageShell(`${title || '駅を調べる'}｜街巡-まちめぐ-`, `${title}。全国8,981駅の街力を調べられます。`, body, pref ? prefUrl(pref) : null, '', req.get('user-agent') || ''));
  } catch (e) {
    console.error('[v16] 検索失敗:', e.message);
    res.status(500).send('ただいま表示できません');
  }
});

// ★v56：このブラウザからのアクセスを GA4 に数えない／数える（ともき自身の確認用）
function gaSwitchPage(off) {
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>アクセス解析の設定</title>
<style>body{font-family:-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif;background:#EAF4FB;color:#1F2A44;margin:0;padding:40px 20px;text-align:center}div{max-width:460px;margin:0 auto;background:#fff;border-radius:18px;padding:26px 22px;box-shadow:0 10px 26px rgba(31,42,68,.10)}b{font-size:20px}p{line-height:1.8}a{color:#1B6FA6}</style></head><body><div id="m"><b>設定中…</b></div>
<script>var ok=false;try{${off ? "localStorage.setItem('mm_ga_off','1')" : "localStorage.removeItem('mm_ga_off')"};ok=true;}catch(e){}
document.getElementById('m').innerHTML=ok?'${off ? '<b>このブラウザは数えません</b><p>このブラウザからの machimegu.com へのアクセスは、Googleアナリティクスに送られなくなりました。<br>別のブラウザ（Safari・Chromeなど）でも外したいときは、そちらでもこのページを1回開いてください。<br>元に戻すときは <a href="/ga-on">/ga-on</a> を開きます。</p>' : '<b>このブラウザも数えます</b><p>アクセス解析の対象に戻しました。</p>'}<p><a href="/">トップへ</a></p>':'<b>設定できませんでした</b><p>このブラウザは保存ができない設定（プライベートモードなど）のようです。</p>';</script></body></html>`;
}
app.get('/ga-off', (req, res) => { res.set('Cache-Control', 'no-store'); res.set('Content-Type', 'text/html; charset=utf-8'); res.send(gaSwitchPage(true)); });
app.get('/ga-on', (req, res) => { res.set('Cache-Control', 'no-store'); res.set('Content-Type', 'text/html; charset=utf-8'); res.send(gaSwitchPage(false)); });

// ★v13：App Store の今の版を覚えておく箱（取れるまでは空＝お知らせは出ない）
const storeInfo = { version: '', note: '', checkedAt: 0, rating: 0, ratingCount: 0, shots: [], notes: '', releasedAt: '' };
const APP_STORE_LOOKUP = 'https://itunes.apple.com/lookup?id=6804345019&country=jp';

// リリースノートから、お知らせ用の一文を作る
//   1行目の先頭の「・」を取り、最初の「。」までを使う。長ければ60字で切る。
function noteFromReleaseNotes(text) {
  if (typeof text !== 'string') return '';
  const first = text.split(/\r?\n/).map((l) => l.trim()).find((l) => l.length > 0) || '';
  let line = first.replace(/^[・\-\*●■◆]\s*/, '');
  const i = line.indexOf('。');
  if (i >= 0) line = line.slice(0, i + 1);
  if (line.length > 60) line = line.slice(0, 59) + '…';
  return line;
}

// ★v53：版の大小（a が新しければ正、同じなら0、古ければ負）
function storeVerCmp(a, b) {
  const pa = String(a).split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b).split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) { const d = (pa[i] || 0) - (pb[i] || 0); if (d) return d; }
  return 0;
}

async function refreshStoreVersion() {
  if ((process.env.STORE_CHECK || '').trim().toLowerCase() === 'off') return;
  try {
    // ★v53：毎回ちがう番号を付けて、途中で覚えられた古い答えを使わせない
    const res = await fetch(`${APP_STORE_LOOKUP}&_=${Date.now()}`, { signal: AbortSignal.timeout(10000), cache: 'no-store', headers: { 'Cache-Control': 'no-cache' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const r = data && Array.isArray(data.results) ? data.results[0] : null;
    const v = r && typeof r.version === 'string' ? r.version.trim() : '';
    // ★形が正しい版だけ受け取る（例 1.9.0）。おかしな値で上書きしない。
    if (!/^\d+\.\d+(\.\d+)?$/.test(v)) throw new Error('版の形が不正: ' + v);
    // ★v53：いま覚えている版より古い答えが返ってきたら、何も変えない
    if (storeInfo.version && storeVerCmp(v, storeInfo.version) < 0) {
      console.warn(`[v53] App Store が古い版を返した（${v}）。${storeInfo.version} のままにする`);
      return;
    }
    const note = noteFromReleaseNotes(r.releaseNotes);
    if (v !== storeInfo.version) {
      console.log(`[v13] App Store の版: ${storeInfo.version || '(未取得)'} → ${v}／お知らせ「${note}」`);
    }
    storeInfo.version = v;
    storeInfo.note = note;
    // ★v22：サイトの構造化データ（Googleの検索結果の★表示）に使う
    storeInfo.notes = typeof r.releaseNotes === 'string' ? r.releaseNotes.trim().slice(0, 600) : '';
    storeInfo.releasedAt = typeof r.currentVersionReleaseDate === 'string' ? r.currentVersionReleaseDate : '';
    storeInfo.rating = Number(r.averageUserRating) || 0;
    storeInfo.ratingCount = Number(r.userRatingCount) || 0;
    // ★v23：App Store のスクショ（サイトのトップに並べる。460px幅に取り直す）
    if (Array.isArray(r.screenshotUrls) && r.screenshotUrls.length) {
      storeInfo.shots = r.screenshotUrls.slice(0, 10).map((u) => String(u).replace(/\/[0-9x]+bb\.(jpg|png)$/, '/460x0w.jpg'));
    }
    storeInfo.checkedAt = Date.now();
  } catch (e) {
    // ★失敗しても前回の値を使い続ける
    console.warn('[v13] App Store の版の確認に失敗（前回の値を使う）:', e.message);
  }
}

// 起動10秒後に1回、以後1時間ごと
setTimeout(() => { refreshStoreVersion(); }, 10 * 1000).unref();
setInterval(() => { refreshStoreVersion(); }, 60 * 60 * 1000).unref();

// ★v12：起動時に、壊れた TILE_URL を見つけたらログに出す。
//   （アプリ側でも https と {z}{x}{y} を確かめて、壊れた値は捨てる）
{
  const t = (process.env.TILE_URL || '').trim();
  if (t && !(t.startsWith('https://') && t.includes('{z}') && t.includes('{x}') && t.includes('{y}'))) {
    console.warn('[v12] TILE_URL の形が正しくない（https と {z}{x}{y} が必要）。アプリは既定の地図を使う:', t);
  }
  console.log('[v12] /api/version のアプリ向け設定:', JSON.stringify(appConfigFromEnv()));
}

// ═══════════════════════════════════════════════════════════════
// 管理者専用エンドポイント（Firebase認証必須）
// ═══════════════════════════════════════════════════════════════

// 管理者ダッシュボード本体（HTML配信）
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// 管理者プロフィール確認
app.get('/api/admin/me', requireAdmin, (req, res) => {
  res.json({ uid: req.adminUid, email: req.adminEmail });
});

// 手動再計算トリガー（クエリ ?mode=full|incremental|auto、デフォルトauto）
app.post('/api/admin/rebuild', requireAdmin, (req, res) => {
  if (buildState.running) {
    return res.status(409).json({ error: '既に実行中', status: getBuildStatus() });
  }
  // ★★ 重要修正：手動rebuildは常にフルモードで実行 ★★
  // 旧仕様: autoモード時、checkRebuildMode が「up-to-date」判定するとスキップされていた
  //        （四半期内＆キャッシュ存在＆新規駅なしで「再計算不要」とみなされる）
  // 新仕様: 管理者が明示的にボタンを押した場合は必ず全駅再計算する
  //        スコア計算ロジック変更後（配点変更、ボーナス追加等）でも確実にキャッシュ更新できる
  const requestedMode = req.query.mode || 'full';  // デフォルトをfullに変更
  
  if (requestedMode === 'incremental') {
    // 明示的にincremental指定された場合のみ差分計算
    const check = checkRebuildMode();
    if (check.mode === 'incremental') {
      rebuildScores({ mode: 'incremental', stations: check.stations })
        .catch(e => {
          console.error('rebuild failed:', e);
          notifyOps('rebuild failed (incremental, admin)', e && e.stack ? e.stack : String(e));
        });
      return res.json({ ok: true, message: `差分計算開始（${check.stations.length}駅）`, status: getBuildStatus() });
    } else {
      console.log('[admin] incremental要求だが差分なし → フルモードで実行');
    }
  }
  
  // デフォルト：強制フルモード
  console.log('[admin] 手動rebuild受信: 強制フルモード実行（autoスキップ廃止）');
  rebuildScores({ mode: 'full' }).catch(e => {
    console.error('rebuild failed:', e);
    notifyOps('rebuild failed (full, admin)', e && e.stack ? e.stack : String(e));
  });
  return res.json({ ok: true, message: '強制フル再計算開始（全駅再計算）', status: getBuildStatus() });
});

// ★巻き戻し（前期版キャッシュを現行へ復帰）
//   スコア計算の方針を変える大改修では、7時間かけた結果が期待と違う場合に
//   戻す手段が要る。rebuild完了時に保存される前期版を現行へ戻す。
//   ・実行中は拒否（書き換え競合の防止）
//   ・戻す前に現在のキャッシュを .rollback_backup として退避（二重の保険）
app.post('/api/admin/rollback', requireAdmin, (req, res) => {
  if (buildState.running) {
    return res.status(409).json({ error: 'rebuild実行中は巻き戻せない', status: getBuildStatus() });
  }
  try {
    if (!fs.existsSync(SCORES_CACHE_PREV_FILE)) {
      return res.status(404).json({ error: '前期版キャッシュが存在しない' });
    }
    const prev = JSON.parse(fs.readFileSync(SCORES_CACHE_PREV_FILE, 'utf8'));
    const prevCount = Object.keys(prev.stations || {}).length;
    if (prevCount === 0) {
      return res.status(400).json({ error: '前期版キャッシュが空' });
    }
    // 現行を退避（巻き戻しの巻き戻し用）
    try {
      fs.writeFileSync(SCORES_CACHE_FILE + '.rollback_backup', JSON.stringify(scoresCache));
    } catch(e) {
      console.warn('[rollback] 現行の退避に失敗:', e.message);
    }
    scoresCache = prev;
    fs.writeFileSync(SCORES_CACHE_FILE, JSON.stringify(prev));
    console.log(`[rollback] 前期版へ巻き戻した: ${prevCount}駅 / builtAt=${new Date(prev.builtAt||0).toLocaleString('ja-JP')} / axisSig=${prev.axisSig||'なし'}`);
    return res.json({
      ok: true,
      message: `前期版へ巻き戻した（${prevCount}駅）`,
      builtAt: prev.builtAt,
      builtAtStr: prev.builtAt ? new Date(prev.builtAt).toLocaleString('ja-JP') : '不明',
      axisSig: prev.axisSig || null
    });
  } catch(e) {
    console.error('[rollback] 失敗:', e);
    return res.status(500).json({ error: e.message });
  }
});

// 差分レポート（前期版 vs 今期版）
app.get('/api/admin/diff', requireAdmin, (req, res) => {
  const radius = parseInt(req.query.radius) || 800;
  const rKey = `r${radius}`;
  
  // 前期版を読込
  let previousCache = null;
  try {
    if (fs.existsSync(SCORES_CACHE_PREV_FILE)) {
      previousCache = JSON.parse(fs.readFileSync(SCORES_CACHE_PREV_FILE, 'utf8'));
    }
  } catch(e) {
    console.warn('[diff] 前期版読込失敗:', e.message);
  }
  
  if (!previousCache || !previousCache.stations) {
    return res.json({
      ok: true,
      hasDiff: false,
      message: '前期版データがありません（次回更新後から差分が見れます）',
      currentVersion: scoresCache.version,
      currentBuiltAt: scoresCache.builtAt,
      stations: { rankUp: [], rankDown: [], scoreUp: [], scoreDown: [] }
    });
  }
  
  // 駅マスタで駅名を引けるように
  const stationsMap = {};
  STATIONS.forEach(s => { stationsMap[s.id] = s; });
  
  const rankUp = [];
  const rankDown = [];
  const scoreUp = [];
  const scoreDown = [];
  const rankOrder = { S:0, A:1, B:2, C:3, D:4 };
  
  Object.keys(scoresCache.stations || {}).forEach(sid => {
    const cur = scoresCache.stations[sid][rKey];
    const prev = previousCache.stations[sid] && previousCache.stations[sid][rKey];
    if (!cur || !prev) return;
    
    const stMeta = stationsMap[sid] || { name: sid.split('_')[0], pref: sid.split('_')[1] };
    const scoreDiff = cur.score - prev.score;
    const item = {
      stationId: sid,
      name: stMeta.name,
      pref: stMeta.pref,
      lines: stMeta.lines || [],
      oldScore: prev.score,
      newScore: cur.score,
      oldRank: prev.rank,
      newRank: cur.rank,
      scoreDiff
    };
    
    if (cur.rank !== prev.rank) {
      const oldOrder = rankOrder[prev.rank] !== undefined ? rankOrder[prev.rank] : 5;
      const newOrder = rankOrder[cur.rank] !== undefined ? rankOrder[cur.rank] : 5;
      if (newOrder < oldOrder) rankUp.push(item);
      else rankDown.push(item);
    }
    if (scoreDiff >= 5) scoreUp.push(item);
    else if (scoreDiff <= -5) scoreDown.push(item);
  });
  
  // ソート
  rankUp.sort((a,b) => b.scoreDiff - a.scoreDiff);
  rankDown.sort((a,b) => a.scoreDiff - b.scoreDiff);
  scoreUp.sort((a,b) => b.scoreDiff - a.scoreDiff);
  scoreDown.sort((a,b) => a.scoreDiff - b.scoreDiff);
  
  res.json({
    ok: true,
    hasDiff: true,
    currentVersion: scoresCache.version,
    previousVersion: previousCache.version,
    currentBuiltAt: scoresCache.builtAt,
    previousBuiltAt: previousCache.builtAt,
    radius,
    counts: {
      rankUp: rankUp.length,
      rankDown: rankDown.length,
      scoreUp: scoreUp.length,
      scoreDown: scoreDown.length
    },
    stations: {
      rankUp: rankUp.slice(0, 50),     // 最大50件まで
      rankDown: rankDown.slice(0, 30),
      scoreUp: scoreUp.slice(0, 30),
      scoreDown: scoreDown.slice(0, 30)
    }
  });
});

// ═══════════════════════════════════════════════════════════════
// ★dev環境seed用: 計算済みスコアキャッシュのダウンロード（管理者専用）
//   目的: 本番の scores_cache.json を取得し、GitHubに seed として配置することで
//         dev環境（CACHE_DIR空）でも Overture を再計算せず街力を表示できるようにする。
//   認証: requireAdmin（Firebase ID Token + ADMIN_UIDS チェック）
//   挙動: 現在メモリ上にある scoresCache をそのまま JSON で返す（添付ダウンロード）
//         ファイル本体ではなくメモリ内容を返すので、ボリュームのパスに依存しない。
// ═══════════════════════════════════════════════════════════════
app.get('/api/admin/download-cache', requireAdmin, (req, res) => {
  try {
    const cnt = Object.keys(scoresCache.stations || {}).length;
    if (cnt === 0) {
      return res.status(404).json({ error: 'キャッシュが空です（計算済みデータがありません）' });
    }
    const body = JSON.stringify(scoresCache);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="scores_cache.json"');
    res.setHeader('Cache-Control', 'no-store');
    return res.send(body);
  } catch (e) {
    console.error('[/api/admin/download-cache] error:', e.message);
    return res.status(500).json({ error: e.message });
  }
});

// 旧 /api/rebuild（後方互換、認証なしのまま）→ 削除して認証必須に統一
// app.post('/api/rebuild') は requireAdmin に移行

// ★v10 🔴-1: /api/test を本番から削除（2026-06-05 総合レビュー対応）
//   旧コード:
//     app.get('/api/test', async (req, res) => {
//       const counts = await getRawCounts(35.6896, 139.7006, r);  // ←S3クエリ走る
//       const bonusObj = calcBonus(35.6896, 139.7006);
//       const result = calcScore(counts, r, bonusObj);
//       res.json({ ok: true, ... });
//     });
//   問題:
//     - /api/score, /api/admin, /api/all-scores のレート制限グループ外
//     - 認証ミドルウェアもなし（誰でも叩ける）
//     - 内部で getRawCounts → DuckDBがS3 Parquetへクエリ発行
//     - 攻撃者が叩き続けるとS3 GET費用とメモリ占有が爆発
//   開発時のスモークテストは npm test 等のローカルスクリプトに切り出す。

// ヘルスチェック
// ═══ ★v62：お店の種類の内訳（円グラフ）═══
// ① 穴埋め：今のキャッシュの駅ごとに、内訳だけを数えて足す（点数・ランクは一切さわらない）。
//    起動3分後に自動で始まり、全駅×3半径（約2.7万回）を数え終えるまで裏で動く。途中で再起動しても続きから。
//    順番は HP とアプリの初期の半径500m → 800m → 1200m、それぞれ街力の高い駅から。
//    四半期の再計算（rebuild）が始まったら止まる（rebuild 自体が内訳も数えるので、そちらに任せる）。
let subFill = { running: false, done: 0, total: 0, errors: 0, startedAt: 0, finishedAt: 0 };
let _subCov = { t: 0, v: null };
function subCoverage() {
  if (_subCov.v && Date.now() - _subCov.t < 60000) return _subCov.v;
  let have = 0, tot = 0;
  for (const st of STATIONS) {
    const d = (scoresCache.stations || {})[st.id];
    for (const r of RADII) { tot++; if (d && d[`r${r}_sub`]) have++; }
  }
  _subCov = { t: Date.now(), v: { have, tot } };
  return _subCov.v;
}
async function fillSubBreakdowns() {
  if (subFill.running || buildState.running || !isCacheComplete(scoresCache)) return;
  const sc = (st) => ((scoresCache.stations[st.id] || {}).r500 || {}).score || 0;
  const sts = STATIONS.slice().sort((a, b) => sc(b) - sc(a));
  const jobs = [];
  for (const r of [500, 800, 1200]) for (const st of sts) {
    const d = scoresCache.stations[st.id];
    if (d && !d[`r${r}_sub`]) jobs.push({ st, r });
  }
  if (!jobs.length) { console.log('[内訳] すべて数え済み'); return; }
  subFill = { running: true, done: 0, total: jobs.length, errors: 0, startedAt: Date.now(), finishedAt: 0 };
  console.log(`[内訳] 穴埋め開始: ${jobs.length}件`);
  try {
    await resolveLatestOvertureRelease();
    let sinceSave = 0, streak = 0, stop = false;
    const worker = async () => {
      while (jobs.length && !stop) {
        if (buildState.running) { stop = true; break; }
        const { st, r } = jobs.shift();
        try {
          const det = await getRawCountsDetailed(st.lat, st.lng, r);
          const d = scoresCache.stations[st.id];
          if (d) d[`r${r}_sub`] = det.sub;
          streak = 0;
        } catch (e) {
          subFill.errors++; streak++;
          if (streak >= 30) {
            stop = true;
            console.error('[内訳] 30回続けて失敗 → 中止:', e.message);
            notifyOps('内訳の穴埋めを中止（S3の読み込みが続けて失敗）', e.message);
          }
        }
        subFill.done++;
        if (++sinceSave >= 600) {
          sinceSave = 0; saveScoresCache(scoresCache);
          console.log(`[内訳] 途中保存 ${subFill.done}/${subFill.total}`);
        }
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    if (!buildState.running) saveScoresCache(scoresCache);
    console.log(`[内訳] 終了 ${subFill.done}/${subFill.total}（失敗${subFill.errors}）`);
  } finally {
    subFill.running = false; subFill.finishedAt = Date.now();
  }
}
setTimeout(() => { fillSubBreakdowns().catch((e) => console.error('[内訳] 失敗:', e.message)); }, +process.env.SUB_FILL_DELAY_MS || 3 * 60 * 1000);

// ② アプリが読む：駅1つ・半径1つぶんの内訳（多い順）。まだ数えていなければ 404。
app.get('/api/breakdown', generalLimiter, (req, res) => {
  const id = String(req.query.id || '');
  const r = [500, 800, 1200].includes(+req.query.r) ? +req.query.r : 500;
  const d = (scoresCache.stations || {})[id];
  const sub = d && d[`r${r}_sub`];
  if (!sub) { res.set('Cache-Control', 'no-store'); return res.status(404).json({ error: 'not_ready' }); }
  res.set('Cache-Control', 'public, max-age=86400');
  res.json({ id, r, axes: subBreakdown(sub) });
});

app.get('/api/health', (req, res) => res.json({
  status: 'ok',
  // ★v49：いま動いているサーバの版と、アップデート履歴の状態（出している数／App Store 待ちの数）
  server: 'v96',
  about: { count: stationAbout.count, version: stationAbout.version },   // ★v51：紹介文のある駅の数
  guides: { line: Object.keys(guides.line).length, area: Object.keys(guides.area).length, pref: Object.keys(guides.pref).length, version: guides.version },   // ★v72
  updates: (() => {
    const all = UPDATES ? UPDATES.items.length : 0;
    const vis = visibleUpdates();
    const shown = vis ? vis.items.length : 0;
    return { shown, waiting: all - shown, store: storeInfo.version || '' };
  })(),
  version: scoresCache.version,
  stations: Object.keys(scoresCache.stations || {}).length,
  builtAt: scoresCache.builtAt,
  // ★v62：お店の種類の内訳を数え終えた数（駅×半径）と、穴埋めの進み具合
  breakdown: (() => { const c = subCoverage(); return { have: c.have, total: c.tot, filling: subFill.running, done: subFill.done, todo: subFill.total }; })(),
  building: buildState.running
}));

// ═══════════════════════════════════════════════════════════════
// 起動
// ═══════════════════════════════════════════════════════════════

// ★v10 🟡-9,10: 異常時の運用通知（Discord webhook）
//   DISCORD_WEBHOOK_URL 環境変数を Railway に設定すると有効。
//   未設定でも安全に動作（catch内でURL確認）。
//   発火条件:
//     - uncaughtException / unhandledRejection
//     - rebuildScores の失敗（catch経由でこの関数を呼ぶ）
//   送信に失敗しても運用継続（通知失敗で本体が止まる事故を防ぐ）。
//   レート: 同一メッセージの連投を5分間1回に抑える（ノイズ防止）。
const _notifyLastSent = new Map();
function notifyOps(title, detail) {
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) return;
  const key = String(title).slice(0, 80);
  const now = Date.now();
  const last = _notifyLastSent.get(key) || 0;
  if (now - last < 5 * 60 * 1000) return;  // 5分間に同一titleは1回まで
  _notifyLastSent.set(key, now);
  const msg = `🚨 **${title}**\n\`\`\`\n${String(detail || '').slice(0, 1500)}\n\`\`\``;
  // fire-and-forget（待たない）
  try {
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: msg })
    }).catch(() => {});
  } catch(_) {}
}

// ★Step 1-⑤: 未捕捉例外ハンドラ（プロセスクラッシュ防止）
//   Node.jsで未捕捉例外/Promise rejectionが出るとプロセスが落ち、Railwayが再起動する間サービス断。
//   ログだけ出して継続するように。
//   v10 🟡-9: Discord webhook で通知も飛ばす（DISCORD_WEBHOOK_URL設定時のみ）
process.on('uncaughtException', (err) => {
  console.error('[uncaughtException]', err && err.stack ? err.stack : err);
  notifyOps('uncaughtException', err && err.stack ? err.stack : String(err));
  // プロセスは継続させる（Railway再起動による断を防ぐ）
});
process.on('unhandledRejection', (reason, promise) => {
  console.error('[unhandledRejection]', reason);
  notifyOps('unhandledRejection', String(reason && reason.stack ? reason.stack : reason));
  // 同上、継続
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`[起動] port ${PORT}`));

// 1. 旧キャッシュ即読込（stale-while-revalidate の "stale" 部分）
loadScoresCache();

// 2. DuckDB初期化 → 必要なら再計算
initDB().then(() => {
  console.log('[起動] DuckDB初期化完了');

  // ★dev環境用: DISABLE_AUTO_REBUILD=1 のとき起動時の自動再計算を完全スキップ。
  //   dev は seed キャッシュ（GitHub同梱）で街力表示するだけが目的で、
  //   Overture へのフル再計算は不要かつ失敗する（リリース日付固定のため）。
  //   本番には設定しない＝従来通り四半期/新規駅で自動再計算する。
  //   dev で意図的に再計算したいときは admin の「手動で再計算開始」を使えば可能。
  if (process.env.DISABLE_AUTO_REBUILD === '1') {
    const cnt = Object.keys(scoresCache.stations || {}).length;
    console.log(`[起動] DISABLE_AUTO_REBUILD=1 → 自動再計算スキップ（seed/既存キャッシュ ${cnt}駅で稼働）`);
    return;
  }

  const rebuildCheck = checkRebuildMode();
  console.log(`[起動] rebuild判定:`, rebuildCheck.mode, '/', rebuildCheck.reason);
  
  if (rebuildCheck.mode === 'full') {
    console.log('[起動] フル再計算が必要、30秒後にバックグラウンドで開始');
    setTimeout(() => {
      rebuildScores({ mode: 'full' }).catch(e => {
        console.error('[起動] rebuild failed:', e);
        notifyOps('rebuild failed (full, startup)', e && e.stack ? e.stack : String(e));
      });
    }, 30000);
  } else if (rebuildCheck.mode === 'incremental') {
    console.log(`[起動] 差分計算が必要（${rebuildCheck.stations.length}駅追加）、10秒後にバックグラウンドで開始`);
    setTimeout(() => {
      rebuildScores({ mode: 'incremental', stations: rebuildCheck.stations })
        .catch(e => {
          console.error('[起動] rebuild failed:', e);
          notifyOps('rebuild failed (incremental, startup)', e && e.stack ? e.stack : String(e));
        });
    }, 10000);
  } else {
    const ageDays = Math.floor((Date.now() - scoresCache.builtAt) / (24*60*60*1000));
    console.log(`[起動] キャッシュ有効（${ageDays}日前構築）、再計算スキップ`);
  }
}).catch(e => {
  console.error('[起動] DuckDB初期化失敗:', e);
});
