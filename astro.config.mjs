import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
	// The fonts are the @fontsource files that the lockfile installs, served from the site itself through Astro's fonts
	// option: no request to a font service, the first face preloaded, and fallbacks whose metrics match, so text does not move
	// when a face arrives. Each family keeps its licence, the SIL Open Font License; see the README.
	fonts: [
		{
			provider: fontProviders.local(),
			name: "Bricolage Grotesque",
			cssVariable: "--font-bricolage-grotesque",
			fallbacks: ["sans-serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2"], weight: "400 800", style: "normal" },
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: "Instrument Sans",
			cssVariable: "--font-instrument-sans",
			fallbacks: ["sans-serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2"], weight: "400 700", style: "normal" },
				],
			},
		},
		{
			provider: fontProviders.local(),
			name: "Newsreader",
			cssVariable: "--font-newsreader",
			fallbacks: ["serif"],
			display: "swap",
			options: {
				variants: [
					{ src: ["@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2"], weight: "400 600", style: "normal" },
					{ src: ["@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2"], weight: "400 600", style: "italic" },
				],
			},
		},
	],
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	// The site's three faces — Bricolage Grotesque, Newsreader and Instrument
	// Sans — come from the stylesheet link in src/layouts/Site.astro, because
	// the headings need Bricolage's condensed width axis (font-stretch 75%),
	// which the variable-font pipeline here does not ask Google for.
	devToolbar: { enabled: false },
});
