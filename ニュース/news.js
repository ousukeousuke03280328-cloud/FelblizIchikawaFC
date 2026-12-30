/* ===== ニュースの一覧 =====
   トップページの LATEST NEWS と、ニュースのページは、どちらもこのファイルを読んでいます。
   ・いちばん上に書いた3つ → トップページに出る
   ・全部の記事 → ニュースのページに出る（古い記事も消えない）

   【新しい記事の足し方】
   「const NEWS = [」のすぐ下に、次の1行をコピーして貼り、" " の中を書きます。
   古い記事の行は消さないでください。

	{ midashi:"", hi:"", shashin:"", link:"" },

   midashi = 見出し
   hi      = 日付（例 "2027.01.24"）
   shashin = 写真のファイル名（例 "Taiki.png"）。写真は images フォルダに入れる
   link    = 押したときに開くページ。YouTubeなどはURLをそのまま貼る
             サイトの中のページは、トップページから見た場所を書く（例 "クラブ/歴史/index.html"）
   まだ無いものは "" のままで大丈夫です。写真が無いときはエンブレムが出ます。
*/
const NEWS = [
	{ midashi:"ユヅキ、4試合2得点1アシスト", hi:"2026/12/27", shashin:"", link:"" },
	{ midashi:"イサギ、オン・ファイアー", hi:"", shashin:"", link:"" },
	{ midashi:"ケイトにケビンデブライネが憑依したレイニーデー", hi:"", shashin:"", link:"" },
   { midashi:"私たちのGMは汚いプレイヤーによって攻撃された", hi:"2026/08/30", shashin:"Taiki.png", link:"https://youtu.be/giiJtPXb5J8?si=QzeJARIjAviE2TWy" },
];

