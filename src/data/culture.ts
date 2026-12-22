export type CultureCategory = "musical" | "book" | "media" | "game";

export interface CultureItem {
	title: string;
	subtitle?: string;
	creator: string;
	category: CultureCategory;
	tag: string;
	note: string;
}

export const cultureCategories: { key: "all" | CultureCategory; label: string }[] = [
	{ key: "all", label: "全部" },
	{ key: "musical", label: "音乐剧" },
	{ key: "book", label: "书架" },
	{ key: "media", label: "影与乐" },
	{ key: "game", label: "游戏与跑团" },
];

export const cultureItems: CultureItem[] = [
	{
		title: "巴黎圣母院",
		subtitle: "Notre-Dame de Paris",
		creator: "Luc Plamondon / Richard Cocciante",
		category: "musical",
		tag: "音乐剧",
		note: "“Déchiré, je suis un homme partagé.” 理性与感性拉扯时的共鸣曲目。",
	},
	{
		title: "悲惨世界",
		subtitle: "Les Misérables",
		creator: "Claude-Michel Schönberg / Alain Boublil",
		category: "musical",
		tag: "音乐剧",
		note: "“One more dawn, one more day, one day more!” 站在明日边缘时的破晓前奏。",
	},
	{
		title: "存在主义咖啡馆",
		subtitle: "At the Existentialist Café",
		creator: "莎拉·贝克韦尔",
		category: "book",
		tag: "哲学",
		note: "高二起翻开的一扇窗：存在先于本质、向死而生，以及自由带来的眩晕与责任。",
	},
	{
		title: "雅克和他的主人",
		subtitle: "Jacques et son maître",
		creator: "米兰·昆德拉",
		category: "book",
		tag: "戏剧 / 文学",
		note: "“不管往哪儿走，都是往前走。” 在迷茫与低谷里反复提醒自己继续向前。",
	},
	{
		title: "博尔赫斯诗选 ·《你不是别人》",
		creator: "豪尔赫·路易斯·博尔赫斯",
		category: "book",
		tag: "诗歌",
		note: "时间永远分叉通向无数未来，而我们站在自己脚步编织的迷宫中心。",
	},
	{
		title: "俄狄浦斯王",
		subtitle: "Oedipus Rex",
		creator: "索福克勒斯",
		category: "book",
		tag: "古希腊悲剧",
		note: "当宏大秩序如神谕般悬于头顶，个体的挣扎构成了悲剧最崇高的质地。",
	},
	{
		title: "哈姆雷特",
		subtitle: "Hamlet",
		creator: "威廉·莎士比亚",
		category: "book",
		tag: "现代悲剧",
		note: "当神谕退场、自由摊开成空白考卷，在怀疑之后重新确立「我」的意义。",
	},
	{
		title: "爱乐之城",
		subtitle: "La La Land",
		creator: "Damien Chazelle",
		category: "media",
		tag: "电影",
		note: "“繁星之城，你是否为我闪耀？” 关于梦想、遗憾与彼此照亮的漫长回响。",
	},
	{
		title: "Stay Alive",
		creator: "José González",
		category: "media",
		tag: "单曲",
		note: "“Dawn is coming, open your eyes.” 凌晨四点敲字与破晓前夕的陪伴旋律。",
	},
	{
		title: "Wind of Change",
		creator: "Scorpions",
		category: "media",
		tag: "单曲",
		note: "“The future's in the air, blowing with the wind of change.” 感受时代变革之风。",
	},
	{
		title: "Nothing's Gonna Change My Love for You",
		creator: "George Benson",
		category: "media",
		tag: "单曲",
		note: "温柔而坚定的旋律，在冷漠与喧嚣之外提醒自己继续递出善意。",
	},
	{
		title: "赛博朋克 2077",
		subtitle: "Cyberpunk 2077",
		creator: "CD PROJEKT RED",
		category: "game",
		tag: "RPG",
		note: "从杰克葬礼上《丧钟为谁而鸣》的诗句到夜之城霓虹，让人久久难以忘怀的故事。",
	},
	{
		title: "TRPG / 桌面跑团",
		creator: "莱鸭跑团 · 斟酌小馆",
		category: "game",
		tag: "桌游 / 跑团",
		note: "在骰子与叙事之间体验另一重人生，欢迎同好交流约团。",
	},
];
