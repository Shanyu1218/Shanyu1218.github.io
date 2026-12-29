/**
 * Remark plugin that adds seamless support for LaTeX native delimiters:
 *   - Display math: \[ ... \]  ->  $$ ... $$
 *   - Inline math:  \( ... \)  ->  $ ... $
 *
 * Because CommonMark (`remark-parse`) treats `\(` and `\[` as backslash-escaped
 * ASCII punctuation before AST transforms run, this plugin inspects the original
 * raw slice in `file.value` for non-code blocks (`paragraph` / `heading`), skips
 * inline backtick code spans, converts LaTeX delimiters to `$` / `$$`, and
 * re-parses only the affected block through the same `remark-math`-enabled processor.
 */

function hasOddPrecedingBackslashes(str, bracketPos) {
	let count = 0;
	let k = bracketPos - 1;
	while (k >= 0 && str[k] === "\\") {
		count++;
		k--;
	}
	return count % 2 === 1;
}

export function convertLatexDelimitersOutsideCode(src) {
	let out = "";
	let i = 0;
	let changed = false;
	const len = src.length;

	while (i < len) {
		// 1. Preserve inline / fenced backtick code spans verbatim
		if (src[i] === "`") {
			let tickEnd = i;
			while (tickEnd < len && src[tickEnd] === "`") tickEnd++;
			const tickLen = tickEnd - i;
			const ticks = src.slice(i, tickEnd);

			let searchPos = tickEnd;
			let foundClose = -1;
			while (searchPos < len) {
				const idx = src.indexOf(ticks, searchPos);
				if (idx === -1) break;
				const beforeOk = idx === 0 || src[idx - 1] !== "`";
				const afterPos = idx + tickLen;
				const afterOk = afterPos >= len || src[afterPos] !== "`";
				if (beforeOk && afterOk) {
					foundClose = afterPos;
					break;
				}
				searchPos = idx + 1;
			}

			if (foundClose !== -1) {
				out += src.slice(i, foundClose);
				i = foundClose;
				continue;
			}
			out += ticks;
			i = tickEnd;
			continue;
		}

		// 2. Display math: \[ ... \] (must not be \\[ which is an escaped backslash + [)
		if (
			src[i] === "\\" &&
			src[i + 1] === "[" &&
			hasOddPrecedingBackslashes(src, i + 1)
		) {
			let closeIdx = -1;
			let cursor = i + 2;
			while (cursor < len - 1) {
				if (
					src[cursor] === "\\" &&
					src[cursor + 1] === "]" &&
					hasOddPrecedingBackslashes(src, cursor + 1)
				) {
					closeIdx = cursor;
					break;
				}
				cursor++;
			}

			if (closeIdx !== -1) {
				const inner = src.slice(i + 2, closeIdx).trim();
				out += `\n\n$$\n${inner}\n$$\n\n`;
				i = closeIdx + 2;
				changed = true;
				continue;
			}
		}

		// 3. Inline math: \( ... \)
		if (
			src[i] === "\\" &&
			src[i + 1] === "(" &&
			hasOddPrecedingBackslashes(src, i + 1)
		) {
			let closeIdx = -1;
			let cursor = i + 2;
			while (cursor < len - 1) {
				// Do not cross blank lines for inline math
				if (src[cursor] === "\n" && src[cursor + 1] === "\n") break;
				if (
					src[cursor] === "\\" &&
					src[cursor + 1] === ")" &&
					hasOddPrecedingBackslashes(src, cursor + 1)
				) {
					closeIdx = cursor;
					break;
				}
				cursor++;
			}

			if (closeIdx !== -1) {
				const inner = src.slice(i + 2, closeIdx).trim();
				if (inner.length > 0) {
					out += "$" + inner + "$";
					i = closeIdx + 2;
					changed = true;
					continue;
				}
			}
		}

		out += src[i];
		i++;
	}

	return { text: out, changed };
}

function hasUnclosedDisplayBracket(src) {
	let depth = 0;
	for (let i = 0; i < src.length - 1; i++) {
		if (src[i] === "`") {
			let end = i + 1;
			while (end < src.length && src[end] !== "`") end++;
			i = end;
			continue;
		}
		if (
			src[i] === "\\" &&
			src[i + 1] === "[" &&
			hasOddPrecedingBackslashes(src, i + 1)
		) {
			depth++;
			i++;
		} else if (
			src[i] === "\\" &&
			src[i + 1] === "]" &&
			hasOddPrecedingBackslashes(src, i + 1) &&
			depth > 0
		) {
			depth--;
			i++;
		}
	}
	return depth > 0;
}

const SKIP_TYPES = new Set(["code", "math", "inlineMath", "html", "yaml", "toml"]);

function transformContainer(parent, raw, processor) {
	if (!parent || !Array.isArray(parent.children)) return;

	let idx = 0;
	while (idx < parent.children.length) {
		const child = parent.children[idx];
		if (!child || SKIP_TYPES.has(child.type)) {
			idx++;
			continue;
		}

		if (
			(child.type === "paragraph" || child.type === "heading") &&
			child.position?.start?.offset != null &&
			child.position?.end?.offset != null
		) {
			const startOffset = child.position.start.offset;
			let endOffset = child.position.end.offset;
			let endChildIdx = idx;
			let slice = raw.slice(startOffset, endOffset);

			// Handle \[ ... \] that spans across blank lines (multiple paragraph nodes)
			if (child.type === "paragraph" && hasUnclosedDisplayBracket(slice)) {
				let j = idx + 1;
				while (j < parent.children.length) {
					const next = parent.children[j];
					if (!next || next.type !== "paragraph" || next.position?.end?.offset == null) {
						break;
					}
					const candidate = raw.slice(startOffset, next.position.end.offset);
					if (!hasUnclosedDisplayBracket(candidate)) {
						endChildIdx = j;
						endOffset = next.position.end.offset;
						slice = candidate;
						break;
					}
					j++;
				}
			}

			if (slice.includes("\\[") || slice.includes("\\(")) {
				const { text: converted, changed } = convertLatexDelimitersOutsideCode(slice);
				if (changed) {
					const reparsed = processor.parse(converted);
					parent.children.splice(idx, endChildIdx - idx + 1, ...reparsed.children);
					idx += reparsed.children.length;
					continue;
				}
			}

			idx++;
			continue;
		}

		if (Array.isArray(child.children)) {
			transformContainer(child, raw, processor);
		}
		idx++;
	}
}

export function remarkLatexDelimiters() {
	const processor = this;
	return (tree, file) => {
		const raw = typeof file?.value === "string" ? file.value : String(file?.value || "");
		if (!raw || (!raw.includes("\\[") && !raw.includes("\\("))) {
			return;
		}
		transformContainer(tree, raw, processor);
	};
}
