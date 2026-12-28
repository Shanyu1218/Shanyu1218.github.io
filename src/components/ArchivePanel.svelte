<script lang="ts">
import { onMount } from "svelte";

import type { journal } from "../utils/journal";
import { url } from "../utils/url-utils";

export let tags: string[] = [];
export let categories: string[] = [];
export let sortedPosts: Post[] = [];

const params = new URLSearchParams(window.location.search);
tags = params.has("tag") ? params.getAll("tag") : [];
categories = params.has("category") ? params.getAll("category") : [];
const uncategorized = params.get("uncategorized");

type Post = Awaited<ReturnType<typeof journal>>[number];

interface Group {
	year: number;
	posts: Post[];
}

let groups: Group[] = [];

function formatTag(tagList: string[]) {
	return tagList.map((t) => `#${t}`).join(" ");
}

function getPostCategories(category?: string | string[] | null): string[] {
	if (!category) return [];
	const list = Array.isArray(category) ? category : [category];
	return list.map((c) => String(c).trim()).filter((c) => c.length > 0);
}

onMount(async () => {
	let filteredPosts = tags.length || categories.length || uncategorized
		? sortedPosts.filter((post) => post.collection === "posts")
		: sortedPosts;

	if (tags.length > 0) {
		filteredPosts = filteredPosts.filter(
			(post) =>
				Array.isArray(post.tags) &&
				post.tags.some((tag) => tags.includes(tag)),
		);
	}

	if (categories.length > 0) {
		filteredPosts = filteredPosts.filter((post) =>
			getPostCategories(post.category).some((c) => categories.includes(c)),
		);
	}

	if (uncategorized) {
		filteredPosts = filteredPosts.filter(
			(post) => getPostCategories(post.category).length === 0,
		);
	}

	const grouped = filteredPosts.reduce(
		(acc, post) => {
			const year = Number(post.date.slice(0, 4));
			if (!acc[year]) {
				acc[year] = [];
			}
			acc[year].push(post);
			return acc;
		},
		{} as Record<number, Post[]>,
	);

	const groupedPostsArray = Object.keys(grouped).map((yearStr) => ({
		year: Number.parseInt(yearStr, 10),
		posts: grouped[Number.parseInt(yearStr, 10)],
	}));

	groupedPostsArray.sort((a, b) => b.year - a.year);

	groups = groupedPostsArray;
});
</script>

<div class="card-base border-t-2 border-t-[var(--primary)] px-5 md:px-9 py-7">
    <div class="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--primary)] mb-1.5">TIMELINE · 全站归档</div>
    <h1 class="font-serif-editorial text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">归档</h1>
    {#each groups as group}
        <div>
            <div class="flex flex-row w-full items-center h-[3.75rem]">
                <div class="w-[15%] md:w-[10%] transition text-2xl font-bold text-right text-75">
                    {group.year}
                </div>
                <div class="w-[15%] md:w-[10%]">
                    <div
                            class="h-3 w-3 bg-none rounded-full outline outline-[var(--primary)] mx-auto
                  -outline-offset-[2px] z-50 outline-3"
                    ></div>
                </div>
                <div class="w-[70%] md:w-[80%] transition text-left text-50">
                    {group.posts.length} 条记录
                </div>
            </div>

            {#each group.posts as post}
                <a
                        href={url(post.path)}
                        aria-label={post.title}
                        class="group btn-plain !block h-10 w-full rounded-lg hover:text-[initial]"
                >
                    <div class="flex flex-row justify-start items-center h-full">
                        <!-- date -->
                        <div class="w-[15%] md:w-[10%] transition text-sm text-right text-50">
                            {post.date.slice(5)}
                        </div>

                        <!-- dot and line -->
                        <div class="w-[15%] md:w-[10%] relative dash-line h-full flex items-center">
                            <div
                                    class="transition-all mx-auto w-1 h-1 rounded group-hover:h-5
                       bg-[oklch(0.5_0.05_var(--hue))] group-hover:bg-[var(--primary)]
                       outline outline-4 z-50
                       outline-[var(--card-bg)]
                       group-hover:outline-[var(--btn-plain-bg-hover)]
                       group-active:outline-[var(--btn-plain-bg-active)]"
                            ></div>
                        </div>

                        <!-- post title -->
                        <div
                                class="w-[70%] md:max-w-[65%] md:w-[65%] text-left font-bold
                     group-hover:translate-x-1 transition-all group-hover:text-[var(--primary)]
                     text-75 pr-2 whitespace-nowrap overflow-ellipsis overflow-hidden"
                        >
                            <span class="text-xs font-normal text-[var(--primary)] mr-2">{post.type}</span>{post.title}
                        </div>

                        <!-- tag list -->
                        <div
                                class="hidden md:block md:w-[15%] text-left text-sm transition
                     whitespace-nowrap overflow-ellipsis overflow-hidden text-30"
                        >
                            {formatTag(post.tags)}
                        </div>
                    </div>
                </a>
            {/each}
        </div>
    {/each}
</div>
