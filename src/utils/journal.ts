import { getCollection } from "astro:content";

export async function journal() {
	const [posts, culture] = await Promise.all([
		getCollection("posts"),
		getCollection("culture"),
	]);
	return [...posts, ...culture]
		.filter((e) => !e.data.draft)
		.map((e) => ({
			title: e.data.title,
			collection: e.collection,
			tags: e.data.tags ?? [],
			category: e.collection === "posts" ? e.data.category : null,
			date: e.data.published.toISOString().slice(0, 10),
			path: "/" + e.collection + "/" + e.slug + "/",
			type: { posts: "文章", culture: "回响" }[e.collection],
		}))
		.sort((a, b) => b.date.localeCompare(a.date));
}
