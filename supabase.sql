-- Repasos: progreso sincronizado por código.
-- Pégalo entero en Supabase → SQL Editor → New query → Run.
-- La tabla está cerrada: solo se puede leer o escribir con las dos funciones y conociendo el código.

create table if not exists public.progreso(
  codigo text primary key,
  p jsonb not null default '{}'::jsonb,
  ses jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);
alter table public.progreso enable row level security;
revoke all on public.progreso from anon, authenticated;

create or replace function public.get_progreso(c text) returns jsonb
language sql security definer set search_path = public as $$
  select jsonb_build_object('p', p, 'ses', ses) from progreso where codigo = c and length(c) >= 6;
$$;

-- Mezcla lo que llega con lo guardado: por cada pregunta gana el dato más nuevo (campo t)
-- y las sesiones se juntan sin repetir. Así dos móviles no se pisan.
create or replace function public.set_progreso(c text, np jsonb, nses jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare op jsonb; os jsonb; mp jsonb; ms jsonb;
begin
  if c is null or length(c) < 6 then raise exception 'codigo no valido'; end if;
  np := coalesce(np, '{}'::jsonb); nses := coalesce(nses, '{}'::jsonb);
  select p, ses into op, os from progreso where codigo = c for update;
  op := coalesce(op, '{}'::jsonb); os := coalesce(os, '{}'::jsonb);
  select coalesce(jsonb_object_agg(k,
           case when np ? k and coalesce((np->k->>'t')::bigint, 0) >= coalesce((op->k->>'t')::bigint, 0)
                then np->k else coalesce(op->k, np->k) end), '{}'::jsonb)
    into mp
    from (select jsonb_object_keys(op) k union select jsonb_object_keys(np)) keys;
  select coalesce(jsonb_object_agg(t, arr), '{}'::jsonb) into ms from (
    select t, (select coalesce(jsonb_agg(e order by (e->>'t')::bigint), '[]'::jsonb) from (
        select distinct on (e->>'t') e from (
          select jsonb_array_elements(case when jsonb_typeof(os->t) = 'array' then os->t else '[]'::jsonb end) e
          union all
          select jsonb_array_elements(case when jsonb_typeof(nses->t) = 'array' then nses->t else '[]'::jsonb end) e
        ) todas order by e->>'t'
      ) unicas) arr
    from (select jsonb_object_keys(os) t union select jsonb_object_keys(nses)) temas) w;
  insert into progreso(codigo, p, ses, actualizado) values (c, mp, ms, now())
  on conflict (codigo) do update set p = excluded.p, ses = excluded.ses, actualizado = now();
end;
$$;

grant execute on function public.get_progreso(text) to anon;
grant execute on function public.set_progreso(text, jsonb, jsonb) to anon;
