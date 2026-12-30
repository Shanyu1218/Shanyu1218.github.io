import friendsData from "./friends.json";

export interface FriendLink {
	name: string;
	tag?: string;
	url: string;
	logo: string;
	logoBg?: string;
	logoWide?: boolean;
	description: string;
}

export const friendBlogLinks: FriendLink[] = friendsData.friends ?? [];
export const clubLinks: FriendLink[] = friendsData.clubs ?? [];
export const friendLinks: FriendLink[] = [...friendBlogLinks, ...clubLinks];
