create extension if not exists pgcrypto;

create table if not exists public.ambassadors (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(display_name) between 2 and 100),
  email text not null unique,
  referral_code text not null unique check (referral_code ~ '^JM-[A-HJ-NP-Z2-9]{8}$'),
  points integer not null default 0 check (points >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(guest_name) between 2 and 100),
  guest_email text not null,
  guest_phone text not null,
  reservation_date date not null,
  reservation_time time not null,
  guests smallint not null check (guests between 1 and 8),
  notes text,
  referral_code text references public.ambassadors(referral_code),
  consent_at timestamptz not null,
  qr_token uuid not null unique default gen_random_uuid(),
  vip boolean not null default false,
  status text not null default 'REQUESTED' check (status in ('REQUESTED', 'ATTENDED', 'CANCELLED')),
  created_at timestamptz not null default now()
);

create table if not exists public.gift_cards (
  id uuid primary key default gen_random_uuid(),
  card_code text not null unique check (card_code ~ '^JMR-[A-F0-9]{20}$'),
  amount_cents integer not null check (amount_cents in (5000, 7500, 10000, 15000, 20000)),
  currency text not null default 'eur' check (currency = 'eur'),
  recipient_name text,
  purchaser_email text not null,
  status text not null default 'PENDING' check (status in ('PENDING', 'ACTIVE', 'REDEEMED', 'REFUNDED', 'EXPIRED', 'CANCELLED')),
  expires_at timestamptz not null,
  stripe_checkout_id text unique,
  stripe_payment_intent text,
  paid_at timestamptz,
  redeemed_at timestamptz,
  redeemed_by uuid,
  created_at timestamptz not null default now()
);

create table if not exists public.ambassador_events (
  id uuid primary key default gen_random_uuid(),
  ambassador_id uuid not null references public.ambassadors(id),
  event_type text not null check (event_type in ('reservation_visit', 'social_mention')),
  points integer not null check (points between 1 and 200),
  source_id text not null,
  mention_url text,
  verified_by uuid not null,
  created_at timestamptz not null default now(),
  unique (ambassador_id, event_type, source_id)
);

create index if not exists reservations_date_status_idx on public.reservations (reservation_date, status);
create index if not exists gift_cards_status_expiration_idx on public.gift_cards (status, expires_at);
create index if not exists ambassador_events_ambassador_idx on public.ambassador_events (ambassador_id, created_at desc);

alter table public.ambassadors enable row level security;
alter table public.reservations enable row level security;
alter table public.gift_cards enable row level security;
alter table public.ambassador_events enable row level security;

revoke all on public.ambassadors, public.reservations, public.gift_cards, public.ambassador_events from anon, authenticated;
grant all on public.ambassadors, public.reservations, public.gift_cards, public.ambassador_events to service_role;

create or replace function public.award_ambassador_points(
  p_referral_code text,
  p_event_type text,
  p_points integer,
  p_source_id text,
  p_staff_user_id uuid,
  p_metadata jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_ambassador_id uuid;
  v_event_id uuid;
begin
  if p_event_type not in ('reservation_visit', 'social_mention')
    or p_points not between 1 and 200
    or length(trim(p_source_id)) = 0 then
    raise exception 'Invalid ambassador event';
  end if;

  select id into v_ambassador_id
  from public.ambassadors
  where referral_code = upper(trim(p_referral_code)) and is_active = true
  for update;

  if v_ambassador_id is null then
    raise exception 'Ambassador is not active';
  end if;

  insert into public.ambassador_events (
    ambassador_id, event_type, points, source_id, mention_url, verified_by
  ) values (
    v_ambassador_id,
    p_event_type,
    p_points,
    p_source_id,
    nullif(p_metadata ->> 'mention_url', ''),
    p_staff_user_id
  )
  on conflict (ambassador_id, event_type, source_id) do nothing
  returning id into v_event_id;

  if v_event_id is null then
    return jsonb_build_object('duplicate', true, 'points_awarded', 0);
  end if;

  update public.ambassadors
  set points = points + p_points
  where id = v_ambassador_id;

  return jsonb_build_object('duplicate', false, 'points_awarded', p_points);
end;
$$;

create or replace function public.attend_reservation(p_qr_token uuid, p_staff_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_reservation public.reservations%rowtype;
  v_points integer := 0;
begin
  select * into v_reservation
  from public.reservations
  where qr_token = p_qr_token
  for update;

  if not found then
    raise exception 'Reservation not found';
  end if;
  if v_reservation.status = 'ATTENDED' then
    return jsonb_build_object('points_awarded', 0, 'already_attended', true);
  end if;
  if v_reservation.status <> 'REQUESTED' then
    raise exception 'Reservation cannot be marked attended';
  end if;

  update public.reservations set status = 'ATTENDED' where id = v_reservation.id;
  if v_reservation.referral_code is not null then
    perform public.award_ambassador_points(
      v_reservation.referral_code,
      'reservation_visit',
      100,
      v_reservation.id::text,
      p_staff_user_id,
      '{}'::jsonb
    );
    v_points := 100;
  end if;

  return jsonb_build_object('points_awarded', v_points, 'already_attended', false);
end;
$$;

create or replace function public.redeem_gift_card(p_card_code text, p_staff_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_card public.gift_cards%rowtype;
begin
  update public.gift_cards
  set status = 'REDEEMED', redeemed_at = now(), redeemed_by = p_staff_user_id
  where card_code = upper(trim(p_card_code))
    and status = 'ACTIVE'
    and expires_at > now()
  returning * into v_card;

  if not found then
    raise exception 'Gift card is not active, has expired, or was already redeemed';
  end if;

  return jsonb_build_object(
    'amountCents', v_card.amount_cents,
    'status', v_card.status,
    'redeemedAt', v_card.redeemed_at
  );
end;
$$;

revoke all on function public.award_ambassador_points(text, text, integer, text, uuid, jsonb) from public, anon, authenticated;
revoke all on function public.attend_reservation(uuid, uuid) from public, anon, authenticated;
revoke all on function public.redeem_gift_card(text, uuid) from public, anon, authenticated;
grant execute on function public.award_ambassador_points(text, text, integer, text, uuid, jsonb) to service_role;
grant execute on function public.attend_reservation(uuid, uuid) to service_role;
grant execute on function public.redeem_gift_card(text, uuid) to service_role;
