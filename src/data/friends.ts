export interface FriendLink {
	name: string;
	tag: string;
	url: string;
	logo: string;
	logoBg?: string;
	logoWide?: boolean;
	description: string;
}

export const friendLinks: FriendLink[] = [
	{
		name: "GeekPie_ Association",
		tag: "校内社团",
		url: "https://geekpie.club/",
		logo: "/images/friends/geekpie.png",
		logoBg: "bg-white/95 p-1.5",
		logoWide: false,
		description:
			"上海科技大学信息科学与技术学院（SIST）极客社团，聚集热爱开源、系统、安全、AI 与硬件折腾的伙伴，定期举办 Pie Talk 与各类技术赛事。",
	},
	{
		name: "GeekPie_HPC",
		tag: "超算团队",
		url: "https://hpc.geekpie.club/",
		logo: "/images/friends/geekpie-hpc.png",
		logoBg: "bg-[#2b2b2b] p-1",
		logoWide: true,
		description:
			"GeekPie 旗下的高性能计算与超算竞赛团队，专注并行计算、集群运维与性能调优，征战 ASC / SC / ISC 等国内外超算赛事并维护开源技术 Wiki。",
	},
];
