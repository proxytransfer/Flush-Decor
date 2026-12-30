# REV 0.3 — Supabase schema and storage

Apply `supabase/migrations/20261230_flushdecor_catalogue_and_sales.sql` only to the dedicated FlushDecor project.

## Database contract
- `public.products`: published product catalogue, read-only for public clients.
- `public.sales_leads`: commercial enquiries. Anonymous visitors can INSERT only; no public SELECT, UPDATE, or DELETE.
- `storage.flushdecor-products`: public delivery of known image paths; anonymous upload/list/update/delete is not granted. Upload official product images from the authenticated Supabase Dashboard.

## Security
- RLS is enabled on both public tables.
- Data API grants are explicit because new public tables are not automatically exposed on recent Supabase projects.
- The browser uses only the publishable key. Never place a service-role or secret key in `site/config.js`.
- `request_token` is unique to reject replayed duplicate submissions; a hidden honeypot field filters basic bots.
- No public read policy exists for commercial leads.

## Activation checklist
1. Create/confirm a dedicated Supabase project for FlushDecor (do not use the Mentor GEN1 project).
2. Apply the migration and verify `products` has the two published records.
3. Set the project URL and publishable key in `site/config.js`.
4. Upload official image files to `flushdecor-products` and update `hero_image_url` / `technical_image_url` on each product.
5. Submit a real test lead; verify the row in Supabase Table Editor using an administrator session.
6. Delete the test lead after verification.

## Product data source
Dimensions and construction details are transcribed from the user-provided PDF `Catálogo Mobiliário Contemporâneo A3 (1).pdf`, pages 3 and 6. Image source pages: 1–2 for São Paulo and 4–5 for Nordeste.
