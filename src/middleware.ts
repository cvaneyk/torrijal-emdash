import { defineMiddleware } from "astro:middleware";
/**
 * En Node, Astro vuelve a generar cada tamaño de imagen en cada petición.
 * Con PAGE_CACHE=on guardamos también el resultado de /_image en memoria.
 */
export const onRequest = defineMiddleware(async (ctx, next) => {
	if (ctx.url.pathname === "/_image" && process.env.PAGE_CACHE === "on" && ctx.cache?.enabled) {
		ctx.cache.set({ maxAge: 31536000 });
	}
	return next();
});
