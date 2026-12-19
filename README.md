# Torrijal: EmDash frente a WordPress + Bricks

Web ficticia con portada, blog de 50 entradas, entrada y contacto. Las dos versiones usan los mismos textos, fotos, fuentes y CSS.

## 1. Probar en local

```bash
npm install
cp .env.example .env            # EMDASH_SITE_URL=http://localhost:4321
npx emdash secrets generate     # pega la clave en .env
npm run dev
```

Abre `http://localhost:4321/_emdash/admin/` y deja marcada la opción de incluir contenido de ejemplo. Sin ella, las páginas dan 404.

## 2. EmDash en Coolify

1. Sube esta carpeta a un repositorio y crea una aplicación con **Dockerfile**, puerto `4321`.
2. Volumen persistente en `/app/data` (base de datos y fotos).
3. Variables: `EMDASH_SITE_URL` (con https), `EMDASH_ENCRYPTION_KEY`, `PAGE_CACHE=off`.
4. Entra en `/_emdash/admin/` y completa el asistente con el contenido de ejemplo.

## 3. WordPress + Bricks en el mismo servidor

1. Instala WordPress con Bricks. Enlaces permanentes: `/blog/%postname%/`. Entradas por página: 12.
2. Regenera el XML con tu dominio de EmDash, que es de donde WordPress descarga las fotos:
   `node contenido/generar.mjs https://emdash.tudominio.com`
3. Importa `wordpress/torrijal-wordpress.xml` (Herramientas > Importar) marcando la descarga de adjuntos.
4. Comprime `wordpress/torrijal-bench/` e instálalo como plugin. Carga el CSS y las fuentes.
5. Maqueta en Bricks usando solo las clases de `torrijal.css`, sin estilos locales. La estructura está en `src/pages/`.

## 4. Medir

Pon a los dos contenedores los mismos límites de CPU y RAM. En WordPress, el límite y el consumo incluyen la base de datos.

| Escenario | EmDash | WordPress |
|---|---|---|
| Sin caché | `PAGE_CACHE=off` | Sin caché de página ni Redis |
| Optimizado | `PAGE_CACHE=on` | Caché de página y Redis |

```bash
node medir/lighthouse.mjs https://emdash.tudominio.com https://bricks.tudominio.com 5 sin-cache
k6 run -e URL=https://emdash.tudominio.com medir/carga.js
k6 run -e URL=https://bricks.tudominio.com medir/carga.js
docker stats
```

Los resultados de Lighthouse quedan en `medir/resultados/`. Lanza las pruebas desde fuera del VPS.

## Las imágenes

En Node, EmDash redimensiona cada imagen en cada petición. WordPress guarda los tamaños en disco al subirlas. Con `PAGE_CACHE=on`, `src/middleware.ts` guarda también las imágenes en memoria. La caché se vacía al reiniciar, así que visita las páginas una vez antes de medir.
