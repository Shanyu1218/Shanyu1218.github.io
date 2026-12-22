export interface QuoteItem {
	text: string;
	source: string;
}

export const siteQuotes: QuoteItem[] = [
	// 站点题记 & 初始精选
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

	// 原创句子（来自个人博客）
	{
		text: "时间总在流逝，一切苦难皆有尽头。",
		source: "《To Survive》",
	},
	{
		text: "夏天，它周而复始，迷失的仍会迷失，而我们会在地球的圆周上再次相逢。",
		source: "《To Survive》",
	},
	{
		text: "在所有的短篇小说里，故事总发生在海边，发生在夏天，发生在你的身边。",
		source: "《短篇小说 STORIE BREVI》",
	},
	{
		text: "这是变化的长风，这是不变的静水；这是希望之春，也是绝望之冬。",
		source: "《我们正站在明日的边缘》",
	},
	{
		text: "无论何时，我们早就已然光芒万丈。",
		source: "《我们正站在明日的边缘》",
	},
	{
		text: "祝你能尽情拥抱生活，而不必思考意义。",
		source: "《我们正站在明日的边缘》",
	},
	{
		text: "此刻，我们共同站立在明日的边缘。",
		source: "《我们正站在明日的边缘》",
	},
	{
		text: "如果我们再也不能相见，祝你早，中，晚安。",
		source: "《白日梦蓝》",
	},
	{
		text: "无论是月色动人还是月色弄人，无论我们是否曾在舞台上相见，我只能道声晚安。",
		source: "《高中、悲剧、变化与我》",
	},

	// 文学、哲学与诗词
	{
		text: "你的肉体只是时光，不停流逝的时光，你不过是每一个孤独的瞬息。",
		source: "博尔赫斯《你不是别人》",
	},
	{
		text: "鹏北海，凤朝阳。又携书剑路茫茫。明年此日青云上，却笑人间举子忙。",
		source: "辛弃疾《鹧鸪天》",
	},
	{
		text: "焦虑是自由的眩晕。",
		source: "索伦·克尔凯郭尔",
	},
	{
		text: "人是宇宙的精华，万物的灵长。",
		source: "莎士比亚《哈姆雷特》",
	},
	{
		text: "悟以往之不谏，知来者之可追。",
		source: "陶渊明《归去来兮辞》",
	},

	// 音乐剧与光影
	{
		text: "Even the darkest night will end and the sun will rise.",
		source: "音乐剧《悲惨世界》",
	},
	{
		text: "To see the world, things dangerous to come to, to see behind walls, draw closer, to find each other, and to feel. That is the purpose of life.",
		source: "《白日梦想家》",
	},
	{
		text: "Wie wird man seinen Schatten los?（人该如何摆脱自己的影子？）",
		source: "音乐剧《莫扎特！》",
	},
	{
		text: "Here's to the ones who dream, foolish as they may seem.",
		source: "《爱乐之城》Audition (The Fools Who Dream)",
	},
	{
		text: "Who lives, who dies, who tells your story?",
		source: "音乐剧《汉密尔顿》",
	},
	{
		text: "I am not throwing away my shot.",
		source: "音乐剧《汉密尔顿》My Shot",
	},
	{
		text: "Wait for it — I am the one thing in life I can control.",
		source: "音乐剧《汉密尔顿》Wait for It",
	},
	{
		text: "Wenn ich tanzen will, dann tanz ich so wie's mir gefällt.（我想起舞时，便按自己的方式起舞。）",
		source: "音乐剧《伊丽莎白》",
	},
	{
		text: "We used to look up at the sky and wonder at our place in the stars.",
		source: "《星际穿越》",
	},
	{
		text: "Do not go gentle into that good night. Rage, rage against the dying of the light.",
		source: "狄兰·托马斯 / 《星际穿越》",
	},
	{
		text: "就像微弱却不灭的余烬，那段旅程依然照亮着往后的每一天。",
		source: "《葬送的芙莉莲》",
	},

	// 歌单中的摇滚、民谣、香颂与华语
	{
		text: "The future's in the air, blowing with the wind of change.",
		source: "Scorpions · Wind of Change",
	},
	{
		text: "We can be heroes, just for one day.",
		source: 'David Bowie · "Heroes"',
	},
	{
		text: "All that you touch and all that you see... everything under the sun is in tune, but the sun is eclipsed by the moon.",
		source: "Pink Floyd · Eclipse",
	},
	{
		text: "Перемен! Требуют наши сердца.（变革！我们的心在呼唤变革！）",
		source: "Кино · Хочу перемен",
	},
	{
		text: "А над городом плывут облака, закрывая небесный свет... Звезда по имени Солнце.（一颗名为太阳的星。）",
		source: "Кино · Звезда по имени Солнце",
	},
	{
		text: "站在能分割世界的桥，还是看不清，在那些时刻，遮蔽我们眼睛的究竟是什么。",
		source: "万能青年旅店《秦皇岛》",
	},
	{
		text: "我转身向大海走去。",
		source: "草东没有派对《山海》",
	},
	{
		text: "让我们举起杯，敬这漫长又短暂的黑夜。",
		source: "上海彩虹室内合唱团《醉鬼的敬酒曲》",
	},
	{
		text: "May you stay forever young.",
		source: "Bob Dylan · Forever Young",
	},
	{
		text: "The answer, my friend, is blowin' in the wind.",
		source: "Bob Dylan · Blowin' in the Wind",
	},
	{
		text: "Et si tu n'existais pas, dis-moi pourquoi j'existerais.（假如你不存在，告诉我我为何存在。）",
		source: "Joe Dassin",
	},
	{
		text: "I'd rather fail like a mortal than flail like a god.",
		source: "Andrew Bird · Sisyphus",
	},
	{
		text: "Sing us a song, you're the piano man.",
		source: "Billy Joel · Piano Man",
	},
	{
		text: "一代人终将老去，但总有人正年轻。",
		source: "刺猬乐队",
	},
	{
		text: "流水它带走光阴的故事，改变了我们。",
		source: "罗大佑《光阴的故事》",
	},
];
