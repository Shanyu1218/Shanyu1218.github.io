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
const specCollection = defineCollection({
	schema: z.object({}),
});
export const collections = {
	posts: postsCollection,
	spec: specCollection,
};
