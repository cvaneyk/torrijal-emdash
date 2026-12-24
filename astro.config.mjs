import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig, memoryCache } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";
import { emvb } from "@perkyzz/emvb";

export default defineConfig({
	output: "server",
	adapter: node({ mode: "standalone" }),
	image: { layout: "constrained" },
	cache: { provider: memoryCache() },
	integrations: [
		react(),
		emdash({
			database: sqlite({ url: "file:./data/emdash.db" }),
			storage: local({ directory: "./data/uploads", baseUrl: "/_emdash/api/media/file" }),
			plugins: [emvb()],
		}),
	],
	devToolbar: { enabled: false },
});