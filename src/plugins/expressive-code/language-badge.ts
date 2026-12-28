/**
 * Based on the discussion at https://github.com/expressive-code/expressive-code/issues/153#issuecomment-2282218684
 */
import { definePlugin } from "@expressive-code/core";

export function pluginLanguageBadge() {
	return definePlugin({
		name: "Language Badge",
		baseStyles: () => `
      [data-language]::before {
        position: absolute;
        z-index: 2;
        right: 0.55rem;
        top: 0.5rem;
        padding: 0.1rem 0.45rem;
        content: attr(data-language);
        font-family: "JetBrains Mono Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        font-size: 0.68rem;
        font-weight: 600;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: oklch(0.42 0.075 var(--hue));
        background: rgba(255, 255, 255, 0.85);
        border: 1px solid rgba(22, 36, 40, 0.10);
        border-radius: 0.2rem;
        pointer-events: none;
        transition: opacity 0.25s;
        opacity: 0;
      }
      :root.dark [data-language]::before {
        color: oklch(0.76 0.065 var(--hue));
        background: rgba(26, 31, 33, 0.90);
        border-color: rgba(232, 230, 223, 0.12);
      }
      .frame:not(.has-title):not(.is-terminal) {
        @media (hover: none) {
          & [data-language]::before {
            opacity: 1;
            margin-right: 3rem;
          }
          & [data-language]:active::before {
            opacity: 0;
          }
        }
        @media (hover: hover) {
          & [data-language]::before {
            opacity: 1;
          }
          &:hover [data-language]::before {
            opacity: 0;
          }
        }
      }
    `,
	});
}
