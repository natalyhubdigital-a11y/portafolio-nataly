# Nataly Suárez — landing de la agencia

Sitio de la práctica de IA aplicada de Nataly Suárez Martínez (Bogotá). Next.js (App Router), TypeScript y Tailwind. Los textos viven en un solo archivo, `content/site.ts`, y están marcados como borrador.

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
| `SUPABASE_SERVICE_ROLE_KEY` | solo servidor | Inserta en `public.leads`. No uses el prefijo `NEXT_PUBLIC_`. |
| `NEXT_PUBLIC_SITE_URL` | opcional | URL canónica. Si falta, se usa `https://portafolio-nataly.vercel.app`. |

La anon key no hace falta. `anon` y `authenticated` no tienen privilegios sobre `leads`.

## Base de datos

Migración: `supabase/migrations/20261130234022_create_leads.sql`.

Crea `public.leads` con RLS habilitado y forzado, sin políticas. Solo `service_role` puede insertar y leer. En el SQL Editor del proyecto (o con la CLI):

```bash
supabase db push
```

También puedes pegar el archivo en el SQL Editor. Los leads se consultan desde el dashboard de Supabase.

## Scripts

```bash
npm run dev
npm run build
npm run lint
node --experimental-strip-types --test lib/validate-lead.test.ts
```

## Fotos

Las imágenes de `public/images` vienen del portafolio anterior. Son fotografía de archivo (Pexels), no retratos de Nataly ni de las marcas.
