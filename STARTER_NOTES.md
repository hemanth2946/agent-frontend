# Starter Notes

Things to do when you adopt this starter kit for a real product.

## 1. Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

- `NEXT_PUBLIC_API_URL` — your backend base URL
- `NEXT_PUBLIC_APP_URL` — your public site URL (used for SEO canonical URLs)
- `NEXT_PUBLIC_MEDIA_URL` — CDN / R2 public URL for uploaded assets
- `NEXT_PUBLIC_SITE_NAME` — your product name

## 2. Add authentication

Search for `// TODO(auth)` comments — there are three:

- `src/services/api/auth-token.ts` — return the stored access token
- `src/app/(admin)/layout.tsx` — add a server-side auth guard before rendering children
- Possibly add a login page under `src/app/(public)/login/`

## 3. Replace branding

- `src/config/constants.ts` — change `PRODUCT_NAME` and `STORAGE_PREFIX`
- `src/app/layout.tsx` — update the root `<title>` and `<meta>` description
- `src/app/globals.css` — replace `--color-primary` and `--color-accent` with your brand colors

## 4. Rename "items" to your domain model

The `src/features/items/` module is a working example. Rename it, or use it as a template:

1. Copy the folder structure
2. Rename types, schema fields, and API paths
3. Update the MSW handlers in `src/test/msw/handlers/`

## 5. Set up R2 / S3 for file uploads

`src/ui/forms/FileUpload/` calls `POST /web/admin/uploads/sign` to get a presigned URL.
Implement that endpoint in your backend to point at your R2 bucket.

## 6. Set up revalidation webhooks

The public items list uses ISR with `revalidate: 60`. For immediate invalidation on content
changes, call `revalidateTag("items")` from a Next.js Route Handler triggered by your backend.

## 7. Add observability

The starter ships with no analytics or error tracking. Candidates:

- Error tracking: Sentry (`@sentry/nextjs`)
- Analytics: Plausible, Fathom, or Umami
- Logging: Axiom, Datadog, or Logtail via `src/lib/logger.ts`

## 8. Harden the CSP

`next.config.ts` has no Content-Security-Policy header yet. Add one via `headers()` once
you know your allowed script / image / connect sources.
