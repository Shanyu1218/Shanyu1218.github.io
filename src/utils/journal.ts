import { getCollection } from "astro:content";

export async function journal() {
	const [posts, culture, thoughts] = await Promise.all([
		getCollection("posts"),
		getCollection("culture"),
		getCollection("thoughts"),
	]);
	return [...posts, ...culture, ...thoughts]
		.filter((e) => !e.data.draft)
		.map((e) => ({
			title: e.data.title,
			collection: e.collection,
			tags: e.data.tags ?? [],
			category: e.collection === "posts" ? e.data.category : null,
			date: e.data.published.toISOString().slice(0, 10),
			path:
				e.collection === "thoughts"
					? "/thoughts/#" + e.slug
					: "/" + e.collection + "/" + e.slug + "/",
			type: { posts: "文章", culture: "回响", thoughts: "涟漪" }[
				e.collection
			],
		}))
		.sort((a, b) => b.date.localeCompare(a.date));
}
