/* ===== カレンダーの共通部分（index.html と kanri.html の両方で使う） ===== */
const YOUBI = ["日", "月", "火", "水", "木", "金", "土"];

/* 日付 → "2026-12-28" の形にする */
function toKey(date){
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return date.getFullYear() + "-" + m + "-" + d;
}

/* 部品を1つ作る（タグ名、クラス名、文字） */
function make(tag, className, text){
	const el = document.createElement(tag);
	if(className){ el.className = className; }
	if(text){ el.textContent = text; }
	return el;
}

/* 名前を書かなかったときに出す名前 */
function defaultName(shurui, kihon){
	if(shurui === "taikai"){ return "大会"; }
	if(shurui === "event"){ return "予定"; }
	return kihon ? "練習" : "追加練習";
}

/* その日の予定を調べる。練習がない日は null */
function getPlan(date){
	const key = toKey(date);
	const kihon = YOTEI.kihon.find(function(k){ return k.youbi === date.getDay(); });
	const tsuika = YOTEI.tsuika[key];

	if(key in YOTEI.chushi){
		return { type:"chushi", label:"中止", jikan:"", basho:"", memo:YOTEI.chushi[key] };
	}
	if(tsuika){
		/* shurui（種類）：renshu=練習 taikai=大会 event=その他 */
		const shurui = tsuika.shurui || "renshu";
		return {
			type: shurui === "renshu" && !kihon ? "tsuika" : shurui,
			label: tsuika.namae || defaultName(shurui, kihon),
			jikan: tsuika.jikan, basho: tsuika.basho, memo: tsuika.memo
		};
	}
	if(kihon){
		return { type:"renshu", label:"練習", jikan:kihon.jikan, basho:kihon.basho, memo:"" };
	}
	return null;
}

/* 1か月分のマスを作る。onPick を渡すと、日付を押せるようになる */
function drawMonth(grid, year, month, onPick, selectedKey){
	grid.replaceChildren();
	YOUBI.forEach(function(y, i){
		grid.append(make("div", "week-name week-" + i, y));
	});

	const firstDay = new Date(year, month, 1).getDay();
	const lastDate = new Date(year, month + 1, 0).getDate();
	const todayKey = toKey(new Date());

	for(let i = 0; i < firstDay; i++){
		grid.append(make("div", "day empty"));
	}
	for(let d = 1; d <= lastDate; d++){
		const date = new Date(year, month, d);
		const key = toKey(date);
		const plan = getPlan(date);
		const cell = make(onPick ? "button" : "div", "day");

		cell.append(make("span", "day-number week-" + date.getDay(), String(d)));
		if(plan){
			cell.classList.add(plan.type);
			cell.append(make("span", "day-label", plan.label));
			if(plan.jikan){ cell.append(make("span", "day-time", plan.jikan)); }
		}
		if(key < todayKey){ cell.classList.add("past"); }
		if(key === todayKey){ cell.classList.add("today"); }
		if(onPick){
			cell.type = "button";
			cell.setAttribute("aria-label", (month + 1) + "月" + d + "日 " + (plan ? plan.label : "練習なし"));
			if(key === selectedKey){ cell.classList.add("selected"); }
			cell.addEventListener("click", function(){ onPick(date); });
		}
		grid.append(cell);
	}
}

/* 三本線ボタン */
const button = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");
if(button){
	button.addEventListener("click", function(){
		menu.classList.toggle("open");
		button.classList.toggle("open");
	});
}
