// node medir/lighthouse.mjs https://emdash.tudominio.com https://bricks.tudominio.com [pasadas] [etiqueta]
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const [a, b, n = "5", etiqueta = "prueba"] = process.argv.slice(2);
if (!a || !b) { console.error("Faltan las dos URL"); process.exit(1); }
const rutas = ["/", "/blog", "/blog/como-colocar-la-estrella-de-dieciseis-puntas-en-un-recibidor", "/contacto"];
const sitios = { EmDash: a.replace(/\/$/, ""), Bricks: b.replace(/\/$/, "") };
const mediana = (v) => { const s = [...v].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const metricas = {
	"Puntuación": (r) => r.categories.performance.score * 100,
	"TTFB (ms)": (r) => r.audits["server-response-time"].numericValue,
	"FCP (ms)": (r) => r.audits["first-contentful-paint"].numericValue,
	"LCP (ms)": (r) => r.audits["largest-contentful-paint"].numericValue,
	"TBT (ms)": (r) => r.audits["total-blocking-time"].numericValue,
	"CLS": (r) => r.audits["cumulative-layout-shift"].numericValue,
	"Peticiones": (r) => r.audits["network-requests"].details.items.length,
	"Total (KB)": (r) => kb(r), "JS (KB)": (r) => kb(r, "Script"), "CSS (KB)": (r) => kb(r, "Stylesheet"), "Imágenes (KB)": (r) => kb(r, "Image"),
};
const kb = (r, tipo) => r.audits["network-requests"].details.items.filter((i) => !tipo || i.resourceType === tipo).reduce((s, i) => s + (i.transferSize || 0), 0) / 1024;
const datos = {}, tmp = join(tmpdir(), `lh-${process.pid}.json`);
// Las pasadas se alternan entre webs para repartir por igual el ruido de la red.
for (const ruta of rutas) for (let i = 0; i < +n; i++) for (const [s, base] of Object.entries(sitios)) {
	const r0 = await fetch(base + ruta);
	if (!r0.ok) { console.error(`${base + ruta} responde ${r0.status}`); process.exit(1); }
	execFileSync("npx", ["--yes", "lighthouse@13", base + ruta, "--only-categories=performance", "--output=json", `--output-path=${tmp}`, "--quiet", "--chrome-flags=--headless=new --no-sandbox"], { stdio: ["ignore", "ignore", "inherit"] });
	const r = JSON.parse(readFileSync(tmp, "utf8"));
	if (r.runtimeError) { console.error(r.runtimeError.message); process.exit(1); }
	for (const [m, f] of Object.entries(metricas)) ((datos[ruta] ??= {})[m] ??= {})[s] = [...(datos[ruta][m][s] ?? []), f(r)];
	console.error(`${s} ${ruta} ${i + 1}/${n}`);
}
let md = `# Lighthouse móvil: ${etiqueta}\n\nMediana de ${n} pasadas. ${new Date().toISOString()}\n`, csv = "ruta,metrica,sitio,pasada,valor\n";
for (const [ruta, ms] of Object.entries(datos)) {
	md += `\n## ${ruta}\n\n| Métrica | EmDash | Bricks |\n|---|---:|---:|\n`;
	for (const [m, v] of Object.entries(ms)) {
		const f = (s) => mediana(v[s]).toFixed(m === "CLS" ? 3 : 0);
		md += `| ${m} | ${f("EmDash")} | ${f("Bricks")} |\n`;
		for (const s of Object.keys(v)) v[s].forEach((x, i) => (csv += `${ruta},${m},${s},${i + 1},${x}\n`));
	}
}
mkdirSync("medir/resultados", { recursive: true });
writeFileSync(`medir/resultados/${etiqueta}.md`, md); writeFileSync(`medir/resultados/${etiqueta}.csv`, csv);
console.log(md);
