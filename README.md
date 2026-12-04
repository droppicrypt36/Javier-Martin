# Javier Martín — Netlify PWA

## Deploy

1. Import the project into Netlify and keep the build settings from `netlify.toml` (`npm test && npm run build`, publish directory `dist`). The build only publishes public app assets; server code, migrations and environment examples stay outside the static deployment.
2. Create a Supabase project and run `supabase/migrations/202612040001_initial.sql` in the SQL editor.
3. Add the variables from `.env.example` in Netlify site settings. Never expose `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY` or `STRIPE_WEBHOOK_SECRET` in frontend code.
4. Set `STRIPE_SECRET_KEY` to a test-mode `sk_test_` key. Add Stripe webhook events `checkout.session.completed` and `checkout.session.expired`, pointing to `https://YOUR_SITE/.netlify/functions/stripe-webhook`, then set its test signing secret as `STRIPE_WEBHOOK_SECRET`.
5. In Supabase Auth, create each staff user and set `app_metadata.role` to `staff` using a trusted admin workflow. Do not grant the role through public signup or user-editable metadata.
6. Deploy over HTTPS. Camera QR scanning requires a secure context and a browser implementing `BarcodeDetector`; staff may enter QR values manually where camera scanning is unavailable.

## Included flows

- Reservations are validated and saved by a Netlify Function; each receives an unguessable QR token. The room panel marks arrival once and grants referral points transactionally.
- Gift cards are created as `PENDING`; only a signature-verified, paid Stripe webhook changes a matching card to `ACTIVE`. The room panel checks and atomically redeems an active, unexpired card.
- Ambassador referral points are written once per reservation or social URL. Social mention verification is an explicit staff review of a public supported-network URL, not an automated platform/API verification.
- ES/EN/FR dish copy and each menu item has separate Javier-story and Esther-pairing playback using the browser's speech engine. The device-provided synthesized voices and sample pairing text are not recordings or real recommendations from Javier Martín or Esther.
- The service worker caches the app shell only. Database and payment operations remain online-only.

The Stripe checkout is restricted to test keys. Reservations still require the restaurant to confirm availability; this site does not provide table inventory or send email/SMS confirmations.

Until Supabase and Stripe test credentials are configured in Netlify, server-backed actions return an explicit configuration error rather than simulating successful reservations or payments.

The menu, prices, address and phone shown in the starter page are sample content. Replace them with restaurant-approved information before launch. The synthesized narration is a preview; supply authorized recordings to use the real speakers' voices.
