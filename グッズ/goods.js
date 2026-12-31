/* ===== グッズのデータ =====
   値段や注文先が決まったら、このファイルの " " の中を書くだけで、ページに出ます。
   まだ決まっていないものは "" のままで大丈夫です（「準備中」と出ます）。

   nedan   = 値段（例 "2,000円（税込）"）
   chumon  = 注文するページのURL。入れると「注文する」ボタンが出る
   shashin = 写真のファイル名。写真は「グッズ」の中の images フォルダに入れる
*/

/* ▼ チームタオル（値段と注文先は、4種類に同じものが出る） */
const TEAM_TOWEL = { nedan:"2,300円", chumon:"" };

const TEAM_TOWEL_LIST = [
	{ namae:"オレンジ×ブラック",     shashin:"team-towel-1.jpg" },
	{ namae:"オレンジ×ホワイト",     shashin:"team-towel-2.jpg" },
	{ namae:"ブラック×オレンジ",     shashin:"team-towel-3.jpg" },
	{ namae:"オレンジ×マスコット柄", shashin:"team-towel-4.jpg" },
];

/* ▼ 巾着袋・クリアファイル（値段と注文先は、1つずつ書く）
   id = ページの上の商品ボタンの行き先。変えないでください */
const KOMONO_LIST = [
	{ id:"kinchaku",   namae:"巾着袋",         nedan:"2,300円", chumon:"", shashin:"kinchaku.jpg" },
	{ id:"clear-file", namae:"クリアファイル", nedan:"300円", chumon:"", shashin:"clear-file.jpg" },
];

/* ▼ 選手タオル（値段と注文先は、全部のタオルに同じものが出る） */
const TOWEL = { nedan:"2,300円", chumon:"" };

const TOWEL_LIST = [
	{ bango:"1",  namae:"片倉 大輝",       shashin:"towel-01.jpg" },
	{ bango:"2",  namae:"辻口 航介",       shashin:"towel-02.jpg" },
	{ bango:"3",  namae:"深井 喬史",       shashin:"towel-03.jpg" },
	{ bango:"7",  namae:"髙比良 優月",     shashin:"towel-07.jpg" },
	{ bango:"8",  namae:"山中 英人",       shashin:"towel-08.jpg" },
	{ bango:"9",  namae:"多田・サントス",  shashin:"towel-09.jpg" },
	{ bango:"10", namae:"桑原 淳",         shashin:"towel-10.jpg" },
	{ bango:"11", namae:"潔 麗生",         shashin:"towel-11.jpg" },
	{ bango:"13", namae:"大倉 啓人",       shashin:"towel-13.jpg" },
	{ bango:"17", namae:"少林寺 寛斗",     shashin:"towel-17.jpg" },
	{ bango:"23", namae:"片倉 大輝",       shashin:"towel-23.jpg" },
	{ bango:"24", namae:"西山 龍之介",     shashin:"towel-24.jpg" },
	{ bango:"69", namae:"岡村 桜助",       shashin:"towel-69.jpg" },
];

/* ▼ 選手ユニフォーム
   本物の写真ができたら、shashin をそのファイル名に変えて、sample を false にする（「サンプル」の表示が消える） */
const UNIFORM = { nedan:"", chumon:"", shashin:"uniform-sample.svg", sample:true };
