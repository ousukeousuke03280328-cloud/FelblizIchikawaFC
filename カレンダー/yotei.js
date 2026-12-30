/* ===== 練習予定のデータ =====
   kanri.html（管理ページ）で保存すると、このファイルが書きかわります。
   kihon=毎週の練習  chushi=中止の日  tsuika=追加・変更・大会・その他の日
   youbi は 0=日 1=月 2=火 3=水 4=木 5=金 6=土 */
const YOTEI = {
	"kihon": [
		{
			"youbi": 0,
			"jikan": "",
			"basho": ""
		},
		{
			"youbi": 1,
			"jikan": "",
			"basho": ""
		},
		{
			"youbi": 4,
			"jikan": "",
			"basho": ""
		}
	],
	"chushi": {
		"2026-12-13": "",
		"2026-12-07": "",
		"2026-12-10": "",
		"2026-12-17": "",
		"2026-12-03": "",
		"2026-12-28": "",
		"2026-12-31": ""
	},
	"tsuika": {
		"2026-12-27": {
			"shurui": "taikai",
			"namae": "大会",
			"jikan": "10:00~13:00",
			"basho": "埼玉スポーツセンター",
			"memo": ""
		},
		"2026-12-20": {
			"shurui": "event",
			"namae": "大忘年会",
			"jikan": "17:00~18:00",
			"basho": "鳥貴族市川店",
			"memo": ""
		},
		"2026-12-24": {
			"shurui": "renshu",
			"namae": "練習",
			"jikan": "12:50~14:50",
			"basho": "学校",
			"memo": ""
		},
		"2026-12-21": {
			"shurui": "renshu",
			"namae": "練習",
			"jikan": "16:00~20:00",
			"basho": "学校",
			"memo": ""
		},
		"2026-12-14": {
			"shurui": "renshu",
			"namae": "練習",
			"jikan": "16:00~20:00",
			"basho": "学校",
			"memo": ""
		},
		"2026-12-06": {
			"shurui": "renshu",
			"namae": "練習",
			"jikan": "19:00~22:00",
			"basho": "水辺のスポーツガーデン",
			"memo": ""
		}
	}
};
