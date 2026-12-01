-- Solicitudes del formulario "Radar de Visibilidad".
--
-- Mismo modelo de acceso que public.leads:
--   * La server action de Next.js inserta con SUPABASE_SERVICE_ROLE_KEY.
--     Esa clave no sale del servidor. No hay política de INSERT para anon:
--     si no, cualquiera podría saltarse la validación y el honeypot por la Data API.
--   * anon y authenticated no tienen privilegios sobre la tabla.
--   * service_role puede INSERT y SELECT. No puede UPDATE ni DELETE por esta vía.
--   * RLS queda habilitado y forzado, sin políticas. Quien no tenga BYPASSRLS
--     no ve ni escribe filas, aunque más adelante alguien le otorgue un GRANT.
--   * service_role tiene BYPASSRLS, así que el INSERT del servidor funciona
--     sin política.
--
-- El GRANT a service_role es explícito. En proyectos donde las tablas nuevas
-- de public ya no quedan expuestas solas a la Data API, sin este GRANT el
-- insert de supabase-js falla con permission denied. anon y authenticated
-- siguen sin acceso.
--
-- Los listados de team_size, channels, tools, lead_volume y response_time
-- tienen que coincidir con content/radar.ts. Un test los compara.

create table public.radar_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  brand_name text not null,
  brand_variants text,
  website text not null,
  social_networks text not null,
  services text not null,
  cities text not null,
  competitors text not null,
  key_searches text not null,
  team_size text not null,
  channels text[] not null,
  tools text[] not null,
  tools_other text,
  lead_volume text not null,
  response_time text not null,
  main_pain text not null,
  full_name text not null,
  email text not null,
  whatsapp text not null,
  consent boolean not null,
  constraint radar_requests_brand_name_trimmed check (brand_name = btrim(brand_name)),
  constraint radar_requests_brand_name_length check (char_length(brand_name) between 2 and 160),
  constraint radar_requests_brand_name_line check (
    position(chr(10) in brand_name) = 0 and position(chr(13) in brand_name) = 0
  ),
  constraint radar_requests_brand_variants_trimmed check (
    brand_variants is null or brand_variants = btrim(brand_variants)
  ),
  constraint radar_requests_brand_variants_length check (
    brand_variants is null or char_length(brand_variants) between 2 and 500
  ),
  constraint radar_requests_brand_variants_line check (
    brand_variants is null
    or (position(chr(10) in brand_variants) = 0 and position(chr(13) in brand_variants) = 0)
  ),
  constraint radar_requests_website_length check (char_length(website) between 12 and 300),
  constraint radar_requests_website_format check (
    website ~ '^https?://[A-Za-z0-9.-]+\.[A-Za-z]{2,}([/?#][^[:space:]]*)?$'
  ),
  constraint radar_requests_social_trimmed check (social_networks = btrim(social_networks)),
  constraint radar_requests_social_length check (char_length(social_networks) between 2 and 2000),
  constraint radar_requests_services_trimmed check (services = btrim(services)),
  constraint radar_requests_services_length check (char_length(services) between 2 and 2000),
  constraint radar_requests_cities_trimmed check (cities = btrim(cities)),
  constraint radar_requests_cities_length check (char_length(cities) between 2 and 2000),
  constraint radar_requests_competitors_trimmed check (competitors = btrim(competitors)),
  constraint radar_requests_competitors_length check (char_length(competitors) between 2 and 2000),
  constraint radar_requests_searches_trimmed check (key_searches = btrim(key_searches)),
  constraint radar_requests_searches_length check (char_length(key_searches) between 2 and 2000),
  constraint radar_requests_team_size_allowed check (
    team_size in ('solo', '2-5', '6-15', '16-50', '50-plus')
  ),
  constraint radar_requests_channels_allowed check (
    cardinality(channels) between 1 and 11
    and channels <@ array[
      'whatsapp',
      'instagram',
      'facebook',
      'tiktok',
      'web',
      'phone',
      'email',
      'marketplace',
      'store',
      'referral',
      'other'
    ]::text[]
    and array_position(channels, ''::text) is null
  ),
  constraint radar_requests_tools_allowed check (
    cardinality(tools) <= 12
    and tools <@ array[
      'hubspot',
      'escala',
      'pipedrive',
      'monday',
      'kommo',
      'zoho',
      'sheets',
      'manychat',
      'make',
      'n8n',
      'none',
      'other'
    ]::text[]
    and array_position(tools, ''::text) is null
  ),
  constraint radar_requests_tools_present check (
    cardinality(tools) > 0 or tools_other is not null
  ),
  constraint radar_requests_tools_other_required check (
    not ('other' = any (tools)) or tools_other is not null
  ),
  constraint radar_requests_tools_other_trimmed check (
    tools_other is null or tools_other = btrim(tools_other)
  ),
  constraint radar_requests_tools_other_length check (
    tools_other is null or char_length(tools_other) between 2 and 200
  ),
  constraint radar_requests_tools_other_line check (
    tools_other is null
    or (position(chr(10) in tools_other) = 0 and position(chr(13) in tools_other) = 0)
  ),
  constraint radar_requests_lead_volume_allowed check (
    lead_volume in ('unknown', 'under-20', '20-50', '51-150', '151-500', '500-plus')
  ),
  constraint radar_requests_response_time_allowed check (
    response_time in ('under-1h', 'same-day', '1-2-days', 'over-2-days', 'unknown')
  ),
  constraint radar_requests_main_pain_trimmed check (main_pain = btrim(main_pain)),
  constraint radar_requests_main_pain_length check (char_length(main_pain) between 10 and 2000),
  constraint radar_requests_full_name_trimmed check (full_name = btrim(full_name)),
  constraint radar_requests_full_name_length check (char_length(full_name) between 2 and 120),
  constraint radar_requests_full_name_line check (
    position(chr(10) in full_name) = 0 and position(chr(13) in full_name) = 0
  ),
  constraint radar_requests_email_lowercase check (email = lower(email)),
  constraint radar_requests_email_length check (char_length(email) between 6 and 160),
  constraint radar_requests_email_format check (
    email ~ '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'
  ),
  constraint radar_requests_whatsapp_trimmed check (whatsapp = btrim(whatsapp)),
  constraint radar_requests_whatsapp_format check (whatsapp ~ '^[0-9+(). -]{7,24}$'),
  constraint radar_requests_consent_required check (consent)
);

comment on table public.radar_requests is
  'Solicitudes del Radar de Visibilidad. Escritura desde el servidor con service_role.';

comment on column public.radar_requests.consent is
  'Tiene que ser true. El formulario no inserta sin la autorización de la Ley 1581.';

comment on column public.radar_requests.brand_variants is
  'Opcional. Otras formas de escribir la marca, ya recortadas por la aplicación.';

comment on column public.radar_requests.lead_volume is
  'Rango que eligió quien pide el radar. No es una medición de la agencia.';

comment on column public.radar_requests.response_time is
  'Rango que eligió quien pide el radar. No es una medición de la agencia.';

comment on column public.radar_requests.whatsapp is
  'WhatsApp de contacto, ya normalizado por la aplicación.';

create index radar_requests_created_at_idx on public.radar_requests (created_at desc);

create index radar_requests_email_idx on public.radar_requests (email);

alter table public.radar_requests enable row level security;

alter table public.radar_requests force row level security;

revoke all on table public.radar_requests from anon, authenticated, service_role;

revoke all on table public.radar_requests from public;

grant select, insert on table public.radar_requests to service_role;
