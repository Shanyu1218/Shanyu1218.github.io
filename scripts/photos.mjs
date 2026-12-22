import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// Only touch the output copy. Existing links and the CMS keep the original paths.
export async function optimizePhotos({ dir, logger }) {
	const root = fileURLToPath(dir);
	const files = await readdir(root, { recursive: true });
	const photos = new Map();
	for (const name of files.filter((f) =>
		/^images[\\/]posts[\\/].+\.(jpe?g|png|webp)$/i.test(f),
	)) {
		const file = join(root, name);
		const source = sharp(await readFile(file));
		const meta = await source.metadata();
		if (meta.pages > 1) continue;
		const full = await source.clone().rotate().toFile(file);
		const url =
			"/" + relative(root, file).split(sep).map(encodeURIComponent).join("/");
		const variants = [];
		for (const width of new Set(
			[640, 1080, 1600].map((w) => Math.min(w, full.width)),
		)) {
			const suffix = "." + width + ".webp";
			await source
				.clone()
				.rotate()
				.resize({ width })
				.webp({ quality: 82 })
				.toFile(file + suffix);
			variants.push({ width, src: url + suffix });
		}
		photos.set(decodeURIComponent(url), { full, url, variants });
	}

	for (const name of files.filter((f) => f.endsWith(".html"))) {
		const path = join(root, name);
		const html = await readFile(path, "utf8");
		// Match Astro's quoted img attributes, leaving code samples and other assets alone.
		const output = html.replace(
			/<img\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi,
			(tag) => {
				const src = tag.match(/\ssrc="(\/images\/posts\/[^"]+)"/)?.[1];
				if (!src || /\ssrcset=/.test(tag)) return tag;
				const photo = photos.get(
					decodeURIComponent(src.replaceAll("&amp;", "&")),
				);
				if (!photo) return tag;
				const { full, url, variants } = photo;
				const sizes = tag.includes("data-shelf")
					? "(max-width: 767px) 95vw, 420px"
					: "(max-width: 850px) 95vw, 810px";
				const attrs = {
					srcset: variants.map((v) => v.src + " " + v.width + "w").join(", "),
					sizes,
					width: full.width,
					height: full.height,
					decoding: "async",
					loading: tag.includes("data-lead") ? "eager" : "lazy",
					"data-full": url,
					"data-full-width": full.width,
					"data-full-height": full.height,
				};
				const extra = Object.entries(attrs)
					.filter(([key]) => !tag.includes(" " + key + "="))
					.map(([key, value]) => key + '="' + value + '"')
					.join(" ");
				return tag.replace(
					' src="' + src + '"',
					" " + extra + ' src="' + variants.at(-1).src + '"',
				);
			},
		);
		if (html !== output) await writeFile(path, output);
	}
	logger.info("Optimized " + photos.size + " photos");
}
