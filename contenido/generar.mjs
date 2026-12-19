// Genera, desde una sola fuente, el seed de EmDash y el XML de importación de WordPress.
// Uso: node contenido/generar.mjs https://emdash.tudominio.com
import { writeFileSync, mkdirSync } from "node:fs";
const origen = (process.argv[2] ?? "http://localhost:4321").replace(/\/$/, "");

const motivos = [
	["estrella", "Estrella", "la estrella de dieciséis puntas", "verde botella, mostaza y blanco cal", "un recibidor", "Las puntas tocan la junta, así que cualquier desvío de dos milímetros se nota."],
	["petalo", "Pétalo", "el pétalo", "añil, azul cielo y mostaza", "una cocina", "Cada flor se completa con cuatro baldosas, y por eso conviene empezar por el centro."],
	["octogono", "Octógono", "el octógono", "granate, rosa y blanco cal", "un comedor", "Los triángulos de las esquinas forman un segundo dibujo cuando el suelo está terminado."],
	["molinillo", "Molinillo", "el molinillo", "verde botella, azul cielo y mostaza", "un pasillo", "Al girar una sola pieza se rompe el dibujo, de modo que se colocan todas en la misma dirección."],
	["arcos", "Arcos", "los arcos concéntricos", "añil, rosa y mostaza", "un dormitorio", "La misma pieza da un círculo, una onda o un abanico según cómo se gire."],
	["flor", "Flor", "la flor de ocho hojas", "rosa, granate y blanco cal", "un baño", "Es un dibujo cerrado: cada baldosa se entiende sola y admite cortes en los bordes."],
	["cruz", "Cruz", "la cruz griega", "negro verdoso, azul cielo y mostaza", "una entrada", "El contraste es alto y aguanta bien habitaciones con mucha luz."],
	["trenza", "Trenza", "la trenza", "verde botella y blanco cal", "una terraza cubierta", "Las líneas cruzan el suelo en diagonal y alargan los espacios estrechos."],
	["rejilla", "Rejilla", "la rejilla", "mostaza, verde botella y blanco cal", "un despacho", "Es el modelo con más color por metro cuadrado, así que pide paredes tranquilas."],
	["terrazo", "Terrazo", "el terrazo", "blanco cal con piedra granate, gris y mostaza", "un local comercial", "No tiene dirección ni dibujo que casar, y es el más rápido de colocar."],
];
const p = (t) => ["p", t], h = (t) => ["h2", t], q = (t) => ["quote", t], l = (...t) => ["ul", t];
const temas = [
	{ cat: "colocacion", t: (m) => `Cómo colocar ${m[2]} en ${m[4]}`, e: (m) => `Replanteo, cortes y juntas para que ${m[2]} llegue entero a la pared.`,
		c: (m) => [p(`Antes de abrir el primer saco de cemento cola, pon en seco dos filas completas de baldosas: una a lo largo y otra a lo ancho de la habitación. Con ${m[2]} esa prueba ahorra disgustos. ${m[5]}`), h("Empieza por el centro"), p(`Marca con azulete los dos ejes de la habitación y coloca la primera pieza en el cruce. Los cortes quedarán repartidos en los bordes, donde los tapan el rodapié o los muebles.`), p("Si la habitación no está a escuadra, y casi ninguna lo está, alinea el dibujo con la pared que se ve al entrar."), h("Qué necesitas"), l("Cemento cola flexible de capa fina", "Llana dentada de 10 milímetros", "Cortadora con disco de diamante y agua", "Crucetas de 1,5 milímetros", "Maza de goma blanca, que no deja marca"), h("Juntas finas y sin prisa"), p("Deja secar la cola dos días antes de rejuntar. Usa un mortero de junta claro, limpia los restos al momento con una esponja húmeda y no dejes que el tinte se seque sobre la pieza."), q("Una baldosa hidráulica no se golpea para asentarla: se aprieta con la mano."), p("Pasadas 48 horas, aplica la primera capa de protector. La segunda va al día siguiente, cruzada respecto a la primera.")] },
	{ cat: "color", t: (m) => `${m[1]}: con qué colores de pared funciona`, e: (m) => `Tres combinaciones probadas para un suelo en ${m[3]}.`,
		c: (m) => [p(`Este modelo lleva ${m[3]}. Es bastante información para un suelo, y lo que hagas en las paredes decide si la habitación descansa o compite.`), h("Repite el color que menos se ve"), p("La regla que mejor nos funciona es llevar a la pared el tono que ocupa menos superficie en la baldosa. El ojo lo reconoce y une las dos cosas sin que parezca un conjunto comprado de una vez."), h("Tres combinaciones"), l("Blanco roto en paredes y el color principal en las puertas", "Zócalo hasta un metro en el tono más oscuro y cal por encima", "Un gris verdoso muy claro, si la habitación da al norte"), p(`Pinta una muestra de un metro por un metro y déjala dos días junto a cuatro baldosas. En ${m[4]} la luz cambia mucho entre la mañana y la tarde.`), h("Lo que evitamos"), p("Los blancos muy azulados hacen que los pigmentos minerales parezcan sucios. También evitamos repetir el dibujo del suelo en cojines o cortinas."), q("El suelo ya habla. La pared puede escuchar."), p("Si dudas entre dos colores, elige el más claro: oscurecer después cuesta una mano, aclarar cuesta tres.")] },
	{ cat: "mantenimiento", t: (m) => `Limpiar y proteger un suelo de ${m[0] === "petalo" ? "pétalo" : m[0] === "octogono" ? "octógono" : m[0]}`, e: () => "Jabón neutro, agua y un protector cada dos años. Lo demás sobra.",
		c: (m) => [p(`La baldosa hidráulica es porosa. La capa de color tiene unos cuatro milímetros y no lleva esmalte, así que ${m[2]} envejece con una pátina suave en lugar de desconcharse.`), h("Cada semana"), p("Barre o aspira antes de fregar, porque la arenilla es lo que de verdad raya. Friega con agua templada y un chorro de jabón neutro, con la fregona bien escurrida."), h("Lo que la estropea"), l("Vinagre, limón y cualquier ácido", "Lejía y amoniaco", "Estropajos metálicos", "Ceras acrílicas de supermercado"), p("Los ácidos se comen el cemento y dejan un cerco mate que no sale. Si cae vino o limón, sécalo enseguida y aclara con agua."), h("Cada dos años"), p(`Echa unas gotas de agua en el suelo. Si oscurecen la pieza en menos de un minuto, toca renovar el protector. En ${m[4]} suele bastar con una tarde de trabajo.`), q("Un buen suelo hidráulico está mejor a los veinte años que el primer día."), p("Las manchas antiguas de grasa salen con una pasta de blanco de España y agua. Se deja secar, se cepilla y se repite.")] },
	{ cat: "taller", t: (m) => `Así prensamos el modelo ${m[1]}`, e: (m) => `Del molde de latón al estante de curado: ${m[3]}, pieza a pieza.`,
		c: (m) => [p(`Cada baldosa empieza con un molde de acero y una trepa, la rejilla de latón que separa los colores. La de ${m[2]} tiene tantos huecos como zonas de color.`), h("El color va primero"), p(`Vertemos a mano los pigmentos, en este caso ${m[3]}, mezclados con cemento blanco y polvo de mármol. Al levantar la trepa los colores se tocan sin mezclarse.`), p(m[5]), h("Tres capas"), l("La cara vista, con el pigmento", "Una capa seca que absorbe el agua sobrante", "El grueso de mortero gris que da resistencia"), p("La prensa hidráulica junta las tres en pocos segundos. De ahí viene el nombre: no hay horno en ningún momento."), h("Agua y paciencia"), p("Las piezas pasan un día sumergidas y después se curan en estantes durante 28 días. Si se adelanta ese plazo, aparecen manchas blancas de sales."), q("Una persona con oficio prensa unas ochenta baldosas en una jornada."), p("Por eso dos piezas nunca son idénticas. La pequeña diferencia de tono es lo que da vida al suelo ya colocado.")] },
	{ cat: "reformas", t: (m) => `Antes y después: ${m[4]} con ${m[2]}`, e: (m) => `Medidas, piezas y decisiones de una reforma con el modelo ${m[1]}.`,
		c: (m) => [p(`El encargo era cambiar el suelo de ${m[4]} de doce metros cuadrados sin tocar las puertas. Había gres de los noventa y solo dos centímetros y medio de margen.`), h("Las cuentas"), p("Con piezas de 20 por 20 centímetros entran 25 baldosas por metro cuadrado. Para doce metros son 300, y pedimos 330 para cubrir cortes y guardar algunas de repuesto."), l("300 baldosas colocadas", "18 gastadas en cortes", "12 guardadas para el futuro"), h("La decisión difícil"), p(`Elegimos ${m[2]}, en ${m[3]}, después de poner tres muestras en el suelo durante una semana. ${m[5]}`), p("Levantamos el gres, nivelamos con mortero autonivelante y esperamos a que la base bajara del tres por ciento de humedad."), h("El resultado"), p("La obra duró ocho días, contando el secado. Lo que más cambió fue la luz, porque la superficie mate reparte los reflejos que antes molestaban."), q("Guarda siempre una caja de repuesto de la misma tirada."), p("Dentro de diez años los colores de una tirada nueva no casarán con los de la vieja, y esas doce piezas valdrán su peso.")] },
];
const categorias = { colocacion: "Colocación", color: "Color", mantenimiento: "Mantenimiento", taller: "Taller", reformas: "Reformas" };
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const posts = [];
for (let i = 0; i < 50; i++) {
	// El orden alterna motivo y tema para que cada listado muestre variedad.
	const m = motivos[i % 10], t = temas[(i + Math.floor(i / 10)) % 5];
	const fecha = new Date(Date.UTC(2026, 11, 15, 9) - i * 6 * 864e5);
	posts.push({ titulo: t.t(m), slug: slug(t.t(m)), extracto: t.e(m), cat: t.cat, fecha, foto: `post-${m[0]}.webp`, alt: `Suelo de baldosa hidráulica modelo ${m[1]}`, cuerpo: t.c(m) });
}
if (new Set(posts.map((x) => x.slug)).size !== 50) throw new Error("Hay slugs repetidos");

// ---------- EmDash ----------
let k = 0;
const bloque = (style, text, extra = {}) => ({ _type: "block", _key: `b${++k}`, style, markDefs: [], children: [{ _type: "span", _key: `s${k}`, text, marks: [] }], ...extra });
const pt = (c) => c.flatMap(([t, v]) => t === "ul" ? v.map((x) => bloque("normal", x, { listItem: "bullet", level: 1 })) : bloque(t === "p" ? "normal" : t === "quote" ? "blockquote" : t, v));
const media = (f, alt) => ({ $media: { file: `media/${f}`, alt, filename: f } });
const campo = (slug, label, type, extra = {}) => ({ slug, label, type, ...extra });
const rep = (slug, label, subFields) => campo(slug, label, "repeater", { validation: { subFields } });
const modelos = ["estrella", "petalo", "octogono", "molinillo", "arcos", "flor"].map((id) => motivos.find((m) => m[0] === id));
export const portada = {
	title: "Suelos de baldosa hidráulica, prensados a mano uno a uno",
	intro: "Hacemos en nuestro taller piezas de 20 × 20 cm con pigmento mineral y cemento. Dinos los metros y te preparamos muestras.",
	modelos_titulo: "Seis modelos para empezar",
	modelos_texto: "Todos se pueden pedir en otros colores a partir de cinco metros cuadrados.",
	proceso_titulo: "De la trepa al suelo en 28 días",
	pasos: [["Color", "Vertemos el pigmento a mano en cada hueco de la trepa de latón."], ["Prensa", "La prensa hidráulica une el color con el mortero en pocos segundos."], ["Agua", "Las piezas pasan un día sumergidas para que el cemento fragüe despacio."], ["Reposo", "Se curan en estantes durante 28 días. Después salen hacia tu obra."]],
	sala_titulo: "Pensada para pisarla",
	sala_texto: "La capa de color tiene cuatro milímetros y no lleva esmalte. Con los años coge una pátina mate, y si se raya se puede pulir.",
	datos: [["Formato", "20 × 20 cm"], ["Grosor", "20 mm"], ["Piezas por m²", "25"], ["Peso por m²", "44 kg"]],
	blog_titulo: "Del cuaderno del taller",
	cierre_titulo: "Cuéntanos cómo es tu suelo",
	cierre_texto: "Con una foto y las medidas podemos calcular las piezas y enviarte un presupuesto.",
};
export const contacto = {
	title: "Pide presupuesto o ven al taller",
	intro: "Respondemos en un día laborable. Si vienes, trae una foto de la habitación.",
	cuerpo: [h("Qué incluir en tu mensaje"), l("Metros cuadrados, aunque sean aproximados", "Una foto de la habitación con luz de día", "El modelo que te gusta, o dos si dudas", "La fecha en que necesitas el suelo"), h("Muestras"), p("Enviamos dos baldosas enteras de cualquier modelo. Si haces el pedido, descontamos su precio."), h("Plazos"), p("Los seis modelos de la portada suelen estar curados. Los colores a medida necesitan cinco semanas desde que apruebas la muestra.")],
	datos: [["Correo", "hola@torrijal.example"], ["Teléfono", "600 000 000"], ["Taller", "Calle de la Trepa, 12"], ["Horario", "Lunes a viernes, de 9 a 14 h"]],
};
const par = (a, x, y) => a.map(([u, v]) => ({ [x]: u, [y]: v }));
const seed = {
	$schema: "https://emdashcms.com/seed.schema.json", version: "1",
	meta: { name: "Torrijal", description: "Web ficticia para comparar EmDash y WordPress con Bricks", author: "Torrijal" },
	settings: { title: "Torrijal", tagline: "Baldosa hidráulica hecha a mano" },
	collections: [
		{ slug: "posts", label: "Entradas", labelSingular: "Entrada", supports: ["drafts", "revisions", "search", "seo"], fields: [campo("title", "Título", "string", { required: true, searchable: true }), campo("fecha", "Fecha", "datetime", { required: true }), campo("featured_image", "Imagen destacada", "image"), campo("excerpt", "Extracto", "text"), campo("content", "Contenido", "portableText", { searchable: true })] },
		{ slug: "portada", label: "Portada", labelSingular: "Portada", supports: ["drafts", "revisions", "seo"], fields: [campo("title", "Titular", "string", { required: true }), campo("intro", "Introducción", "text"), campo("imagen", "Imagen de cabecera", "image"), campo("modelos_titulo", "Modelos: título", "string"), campo("modelos_texto", "Modelos: texto", "text"), rep("modelos", "Modelos", [campo("nombre", "Nombre", "string", { required: true }), campo("detalle", "Colores", "string"), campo("imagen", "Imagen", "image")]), campo("proceso_titulo", "Proceso: título", "string"), rep("pasos", "Pasos", [campo("nombre", "Nombre", "string", { required: true }), campo("texto", "Texto", "text")]), campo("sala_imagen", "Sala: imagen", "image"), campo("sala_titulo", "Sala: título", "string"), campo("sala_texto", "Sala: texto", "text"), rep("datos", "Datos", [campo("dato", "Dato", "string", { required: true }), campo("valor", "Valor", "string")]), campo("blog_titulo", "Blog: título", "string"), campo("cierre_titulo", "Cierre: título", "string"), campo("cierre_texto", "Cierre: texto", "text")] },
		{ slug: "pages", label: "Páginas", labelSingular: "Página", supports: ["drafts", "revisions", "search", "seo"], fields: [campo("title", "Título", "string", { required: true, searchable: true }), campo("intro", "Introducción", "text"), campo("content", "Contenido", "portableText", { searchable: true }), rep("datos", "Datos", [campo("dato", "Dato", "string", { required: true }), campo("valor", "Valor", "string")])] },
	],
	taxonomies: [{ name: "category", label: "Categorías", labelSingular: "Categoría", hierarchical: true, collections: ["posts"], terms: Object.entries(categorias).map(([slug, label]) => ({ slug, label })) }],
	menus: [{ name: "primary", label: "Menú principal", items: [["Modelos", "/#modelos"], ["Blog", "/blog"], ["Contacto", "/contacto"]].map(([label, url]) => ({ type: "custom", label, url })) }],
	content: {
		portada: [{ id: "inicio", slug: "inicio", status: "published", data: { ...portada, imagen: media("portada.webp", "Suelo de baldosa hidráulica con flores añil"), sala_imagen: media("habitacion.webp", "Habitación con zócalo verde y suelo modelo Estrella"), modelos: modelos.map((m) => ({ nombre: m[1], detalle: m[3][0].toUpperCase() + m[3].slice(1), imagen: media(`modelo-${m[0]}.webp`, `Cuatro baldosas del modelo ${m[1]}`) })), pasos: par(portada.pasos, "nombre", "texto"), datos: par(portada.datos, "dato", "valor") } }],
		pages: [{ id: "contacto", slug: "contacto", status: "published", data: { title: contacto.title, intro: contacto.intro, content: pt(contacto.cuerpo), datos: par(contacto.datos, "dato", "valor") } }],
		posts: posts.map((x, i) => ({ id: `post-${i + 1}`, slug: x.slug, status: "published", data: { title: x.titulo, fecha: x.fecha.toISOString(), featured_image: media(x.foto, x.alt), excerpt: x.extracto, content: pt(x.cuerpo) }, taxonomies: { category: [x.cat] } })),
	},
};
writeFileSync(new URL("../seed/seed.json", import.meta.url), JSON.stringify(seed, null, "\t"));

// ---------- WordPress (WXR) ----------
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cd = (s) => `<![CDATA[${s}]]>`;
const gut = (c) => c.map(([t, v]) => t === "p" ? `<!-- wp:paragraph -->\n<p>${esc(v)}</p>\n<!-- /wp:paragraph -->` : t === "h2" ? `<!-- wp:heading -->\n<h2 class="wp-block-heading">${esc(v)}</h2>\n<!-- /wp:heading -->` : t === "quote" ? `<!-- wp:quote -->\n<blockquote class="wp-block-quote"><!-- wp:paragraph -->\n<p>${esc(v)}</p>\n<!-- /wp:paragraph --></blockquote>\n<!-- /wp:quote -->` : `<!-- wp:list -->\n<ul class="wp-block-list">${v.map((x) => `<!-- wp:list-item -->\n<li>${esc(x)}</li>\n<!-- /wp:list-item -->`).join("\n\n")}</ul>\n<!-- /wp:list -->`).join("\n\n");
const f = (d) => d.toISOString().slice(0, 19).replace("T", " ");
const fotos = [["portada.webp", "Suelo de baldosa hidráulica con flores añil"], ["habitacion.webp", "Habitación con zócalo verde y suelo modelo Estrella"], ...modelos.map((m) => [`modelo-${m[0]}.webp`, `Cuatro baldosas del modelo ${m[1]}`]), ...motivos.map((m) => [`post-${m[0]}.webp`, `Suelo de baldosa hidráulica modelo ${m[1]}`])];
const idFoto = Object.fromEntries(fotos.map(([n], i) => [n, 9001 + i]));
const base = posts.at(-1).fecha;
const item = (o) => `<item>
<title>${cd(o.titulo)}</title>
<pubDate>${o.fecha.toUTCString()}</pubDate>
<dc:creator>${cd("torrijal")}</dc:creator>
<content:encoded>${cd(o.contenido ?? "")}</content:encoded>
<excerpt:encoded>${cd(o.extracto ?? "")}</excerpt:encoded>
<wp:post_id>${o.id}</wp:post_id>
<wp:post_date>${cd(f(o.fecha))}</wp:post_date>
<wp:post_date_gmt>${cd(f(o.fecha))}</wp:post_date_gmt>
<wp:comment_status>${cd("closed")}</wp:comment_status>
<wp:ping_status>${cd("closed")}</wp:ping_status>
<wp:post_name>${cd(o.slug)}</wp:post_name>
<wp:status>${cd(o.tipo === "attachment" ? "inherit" : "publish")}</wp:status>
<wp:post_parent>0</wp:post_parent>
<wp:menu_order>0</wp:menu_order>
<wp:post_type>${cd(o.tipo)}</wp:post_type>
<wp:post_password>${cd("")}</wp:post_password>
<wp:is_sticky>0</wp:is_sticky>
${o.extra ?? ""}</item>`;
const meta = (a, b) => `<wp:postmeta><wp:meta_key>${cd(a)}</wp:meta_key><wp:meta_value>${cd(String(b))}</wp:meta_value></wp:postmeta>\n`;
const items = [
	...fotos.map(([n, alt]) => item({ titulo: alt, slug: n.replace(".webp", ""), id: idFoto[n], fecha: base, tipo: "attachment", extra: `<wp:attachment_url>${cd(`${origen}/fotos/${n}`)}</wp:attachment_url>\n${meta("_wp_attachment_image_alt", alt)}` })),
	...posts.map((x, i) => item({ titulo: x.titulo, slug: x.slug, id: 9101 + i, fecha: x.fecha, tipo: "post", contenido: gut(x.cuerpo), extracto: x.extracto, extra: `<category domain="category" nicename="${x.cat}">${cd(categorias[x.cat])}</category>\n${meta("_thumbnail_id", idFoto[x.foto])}` })),
];
mkdirSync(new URL("../wordpress/", import.meta.url), { recursive: true });
writeFileSync(new URL("../wordpress/torrijal-wordpress.xml", import.meta.url), `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:excerpt="http://wordpress.org/export/1.2/excerpt/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:wp="http://wordpress.org/export/1.2/">
<channel>
<title>Torrijal</title>
<link>${origen}</link>
<language>es-ES</language>
<wp:wxr_version>1.2</wp:wxr_version>
<wp:base_site_url>${origen}</wp:base_site_url>
<wp:base_blog_url>${origen}</wp:base_blog_url>
<wp:author><wp:author_id>1</wp:author_id><wp:author_login>${cd("torrijal")}</wp:author_login><wp:author_email>${cd("hola@torrijal.example")}</wp:author_email><wp:author_display_name>${cd("Torrijal")}</wp:author_display_name></wp:author>
${Object.entries(categorias).map(([s, n], i) => `<wp:category><wp:term_id>${901 + i}</wp:term_id><wp:category_nicename>${cd(s)}</wp:category_nicename><wp:category_parent>${cd("")}</wp:category_parent><wp:cat_name>${cd(n)}</wp:cat_name></wp:category>`).join("\n")}
${items.join("\n")}
</channel>
</rss>
`);
console.log(`50 entradas y ${fotos.length} imágenes. Origen de las imágenes para WordPress: ${origen}/fotos/`);
