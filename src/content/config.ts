import { defineCollection, z } from "astro:content";

const optionalString = () =>
	z.preprocess((val) => (val === null ? "" : val), z.string().optional().default(""));

const postsCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		published: z.coerce.date(),
		updated: z.preprocess(
			(val) => (val === "" || val === null ? undefined : val),
			z.coerce.date().optional(),
		),
		draft: z.preprocess(
			(val) => (val === null ? false : val),
			z.boolean().optional().default(false),
		),
		description: optionalString(),
		image: optionalString(),
		tags: z.preprocess(
			(val) => (val === null ? [] : val),
			z.array(z.string()).optional().default([]),
		),
		category: z.union([z.string(), z.array(z.string())]).optional().nullable().default(""),
		lang: optionalString(),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});
const cultureCollection = defineCollection({
	schema: z.object({
		title: z.string(),
		module: z.enum(["音乐剧", "书", "音乐", "游戏"]),
		creator: optionalString(),
		published: z.coerce.date(),
		updated: z.preprocess(
			(val) => (val === "" || val === null ? undefined : val),
			z.coerce.date().optional(),
		),
		rating: z.preprocess(
			(val) => (val === "" || val === null || val === undefined ? undefined : Number(val)),
			z.number().min(1).max(5).optional(),
		),
		description: optionalString(),
		image: optionalString(),
		tags: z.preprocess(
			(val) => (val === null ? [] : val),
			z.array(z.string()).optional().default([]),
		),
		draft: z.preprocess(
			(val) => (val === null ? false : val),
			z.boolean().optional().default(false),
		),
	}),
});
const specCollection = defineCollection({
	schema: z.object({}),
});
export const collections = {
	thoughts: defineCollection({schema: z.object({
		title: z.string(), published: z.coerce.date(), draft: z.boolean().nullish(),
		source: optionalString(), tags: z.array(z.string()).nullish(),
	})}),
	posts: postsCollection,
	culture: cultureCollection,
	spec: specCollection,
};
