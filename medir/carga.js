// k6 run -e URL=https://emdash.tudominio.com medir/carga.js
// Lánzalo desde fuera del VPS y contra una web cada vez.
import http from "k6/http";
import { check } from "k6";
export const options = {
	scenarios: { subida: { executor: "ramping-vus", startVUs: 1, stages: [{ duration: "20s", target: 10 }, { duration: "60s", target: 10 }, { duration: "20s", target: 50 }, { duration: "60s", target: 50 }, { duration: "10s", target: 0 }] } },
	thresholds: { http_req_failed: ["rate<0.01"] },
	summaryTrendStats: ["med", "p(95)", "p(99)", "max"],
};
const rutas = ["/", "/blog", "/blog/como-colocar-la-estrella-de-dieciseis-puntas-en-un-recibidor", "/contacto"];
export default function () {
	const r = http.get(__ENV.URL.replace(/\/$/, "") + rutas[__ITER % rutas.length]);
	check(r, { "responde 200": (x) => x.status === 200 });
}
