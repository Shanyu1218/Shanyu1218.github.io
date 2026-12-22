export interface QuoteItem {
	text: string;
	source: string;
}

export const siteQuotes: QuoteItem[] = [
	{
		text: "Per aspera ad astra. 循此苦旅，以达星辰。",
		source: "塞涅卡 / 站点题记",
	},
	{
		text: "致亘古不变之物，及瞬息万变之物。",
		source: "《高三求生指北》前言",
	},
	{
		text: "这是我们人类最古老的笑话，不管往哪儿走，都是往前走。",
		source: "米兰·昆德拉《雅克和他的主人》",
	},
	{
		text: "时间永远分叉，通向无数的将来。",
		source: "豪尔赫·路易斯·博尔赫斯",
	},
	{
		text: "One more dawn, one more day, one day more!",
		source: "音乐剧《悲惨世界》",
	},
	{
		text: "Dawn is coming, open your eyes.",
		source: "José González · Stay Alive",
	},
	{
		text: "没有谁是一座孤岛，在大海里独踞。",
		source: "约翰·多恩",
	},
	{
		text: "北冰洋与尼罗河会在湿云中交融，我们终能在世界之中再度重相逢。",
		source: "Shanyu1218 · 云梦泽",
	},
];

export interface MusicTrack {
	title: string;
	artist: string;
	tag: string;
	note: string;
}

export const musicCornerTracks: MusicTrack[] = [
	{
		title: "One Day More!",
		artist: "Les Misérables",
		tag: "音乐剧",
		note: "只待黎明，只待破晓，只待明日。",
	},
	{
		title: "Déchiré",
		artist: "Notre-Dame de Paris",
		tag: "音乐剧",
		note: "张江的风与西湖的水之间的撕裂与融合。",
	},
	{
		title: "Stay Alive",
		artist: "José González",
		tag: "民谣 / 电影原声",
		note: "凌晨四点写字时最常单曲循环的歌。",
	},
	{
		title: "Wind of Change",
		artist: "Scorpions",
		tag: "经典摇滚",
		note: "未来已在空气中萌发，随变革之风飞扬。",
	},
	{
		title: "Just the Two of Us",
		artist: "Grover Washington Jr. / Bill Withers",
		tag: "蓝调 / 爵士",
		note: "天台凉风与天边的「蓝调时刻」。",
	},
	{
		title: "Nothing's Gonna Change My Love for You",
		artist: "George Benson",
		tag: "灵魂 / 流行",
		note: "以生命与爱的名义，像指路明灯一样。",
	},
];
