import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, fontProviders } from "astro/config";
import emdash from "emdash/astro";

// Photos are resized on the server by Cloudflare's Images binding, through `cloudflare-binding`, the adapter's default:
// Piny's publishing binds `IMAGES` and the site's own `ASSETS` to an EmDash site, so `/_image` resizes both a photo that
// a page draws through astro:assets and EmDash's own media. EmDash sends its media through `/_image` only where Astro
// allows their path, and it adds that pattern at build time only when it knows the site's address, which Piny gives a
// site only when it runs; so the pattern is named here, with no host. EmDash reads a matched file from its own storage
// by its key, never from another site.
export default defineConfig({
	// Every stylesheet is written into its page, so that no request for styles holds back the first paint: measured on a
	// phone with slow 4G, a linked stylesheet held each page's first paint back by 300 to 990 milliseconds.
	build: { inlineStylesheets: "always" },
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
					{ src: ["@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wdth-normal.woff2"], weight: "400 800", style: "normal" },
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
					{ src: ["@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2"], weight: "400 600", style: "normal" },
					{ src: ["@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2"], weight: "400 600", style: "italic" },
				],
			},
		},
	],
	output: "server",
	adapter: cloudflare(),
	image: {
		remotePatterns: [{ pathname: "/_emdash/api/media/file/**" }],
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
	devToolbar: { enabled: false },
});
