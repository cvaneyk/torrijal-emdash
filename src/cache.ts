import type { AstroGlobal } from "astro";
type Pista = Parameters<AstroGlobal["cache"]["set"]>[0];
/** Caché de página: se activa al arrancar con PAGE_CACHE=on, sin recompilar. */
export function cachear(Astro: AstroGlobal, ...pistas: Pista[]) {
	if (process.env.PAGE_CACHE !== "on" || !Astro.cache?.enabled) return;
	Astro.cache.set({ maxAge: 3600, swr: 86400 });
	for (const p of pistas) if (p) Astro.cache.set(p);
}
