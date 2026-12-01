# Nataly Suárez — landing de la agencia

Sitio de la práctica de IA aplicada de Nataly Suárez Martínez (Bogotá). Next.js (App Router), TypeScript y Tailwind. Los textos de la landing viven en `content/site.ts`. Los del Radar de Visibilidad, la oferta de entrada de IA LAB Latam, viven en `content/radar.ts`. Los dos están marcados como borrador.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

Copia `.env.example` a `.env.local`. El build no las necesita: si faltan al enviar el formulario, la persona ve un mensaje para escribir por correo o WhatsApp.

| Variable | Dónde | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | servidor | URL del proyecto. No se llama a Supabase desde el navegador. |
| `SUPABASE_SERVICE_ROLE_KEY` | solo servidor | Inserta en `public.leads` y `public.radar_requests`. No uses el prefijo `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_SITE_URL` | opcional | URL canónica. Si falta, se usa `https://portafolio-nataly.vercel.app`. |
| `RADAR_SIMULATE_INSERT` | solo desarrollo | Si vale `1` y faltan las claves de Supabase, el Radar responde éxito sin guardar. Se ignora en producción. |

La anon key no hace falta. `anon` y `authenticated` no tienen privilegios sobre `leads` ni sobre `radar_requests`.

## Base de datos

Migraciones:

- `supabase/migrations/20261130234022_create_leads.sql` crea `public.leads`.
- `supabase/migrations/20261201153000_create_radar_requests.sql` crea `public.radar_requests`.

Las dos tablas quedan con RLS habilitado y forzado, sin políticas. Solo `service_role` puede insertar y leer. Hay que aplicarlas en el proyecto (SQL Editor o CLI). Este repositorio no las ejecuta solo:

```bash
supabase db push
```

También puedes pegar cada archivo en el SQL Editor. Las solicitudes se consultan desde el dashboard de Supabase.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
```

## Fotos

Las imágenes de `public/images` vienen del portafolio anterior. Son fotografía de archivo (Pexels), no retratos de Nataly ni de las marcas.
