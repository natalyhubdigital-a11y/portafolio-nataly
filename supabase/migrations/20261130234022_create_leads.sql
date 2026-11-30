-- Solicitudes del formulario "Solicita tu mini auditoría".
--
-- Modelo de acceso (el más cerrado de las dos opciones del formulario):
--   * La server action de Next.js inserta con SUPABASE_SERVICE_ROLE_KEY.
--     Esa clave no sale del servidor. No usamos la anon key en el navegador:
--     una política de INSERT para anon dejaría el alta abierta a quien llame
--     la Data API y se saltaría la validación y el honeypot.
--   * anon y authenticated no tienen privilegios sobre la tabla.
--   * service_role puede INSERT y SELECT (para leer los leads en el dashboard
--     o desde el servidor). No puede UPDATE ni DELETE por esta vía.
--   * RLS queda habilitado y forzado, sin políticas. Quien no tenga BYPASSRLS
--     no ve ni escribe filas, aunque más adelante alguien le otorgue un GRANT.
--   * service_role tiene BYPASSRLS, así que el INSERT del servidor funciona
--     sin política. Los leads se consultan con el rol postgres del dashboard.

create table public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  company text not null,
  phone text,
  problem text not null,
  consent boolean not null,
  constraint leads_full_name_trimmed check (full_name = btrim(full_name)),
  constraint leads_full_name_length check (char_length(full_name) between 2 and 120),
  constraint leads_email_lowercase check (email = lower(email)),
  constraint leads_email_length check (char_length(email) between 6 and 160),
  constraint leads_email_format check (
    email ~ '^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'
  ),
  constraint leads_company_trimmed check (company = btrim(company)),
  constraint leads_company_length check (char_length(company) between 2 and 160),
  constraint leads_phone_trimmed check (phone is null or phone = btrim(phone)),
  constraint leads_phone_format check (
    phone is null or phone ~ '^[0-9+(). -]{7,24}$'
  ),
  constraint leads_problem_trimmed check (problem = btrim(problem)),
  constraint leads_problem_length check (char_length(problem) between 10 and 2000),
  constraint leads_consent_required check (consent)
);

comment on table public.leads is
  'Solicitudes de mini auditoría. Escritura desde el servidor con service_role.';

comment on column public.leads.consent is
  'Tiene que ser true. El formulario no inserta sin consentimiento.';

comment on column public.leads.phone is
  'Opcional. WhatsApp o teléfono, ya normalizado por la aplicación.';

create index leads_created_at_idx on public.leads (created_at desc);

create index leads_email_idx on public.leads (email);

alter table public.leads enable row level security;

alter table public.leads force row level security;

revoke all on table public.leads from anon, authenticated, service_role;
revoke all on table public.leads from public;

grant select, insert on table public.leads to service_role;
