# Clinic Management Admin

This repository bootstraps a simple clinic management admin on top of `Payload CMS` and `Next.js`.

The first version focuses on:
- `users`
- `patients`
- `appointments`
- `encounters`
- `media` uploads for reports and images
- `clinic-settings`

## Stack

- `Next.js 16`
- `Payload CMS 3`
- `MongoDB` via `@payloadcms/db-mongodb`
- `S3-compatible object storage` via `@payloadcms/storage-s3`

## Local setup

1. Copy the example environment file and fill in real values:

   ```bash
   cp .env.example .env
   ```

2. Make sure MongoDB is reachable from `DATABASE_URI`.

3. If you want uploads stored in S3-compatible storage, set all `S3_*` values in `.env`.
   If the S3 values are missing, uploads fall back to local storage in development.

4. Start the app:

   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3000/admin](http://localhost:3000/admin) and create the first admin user.

## Available scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm generate:types
pnpm generate:importmap
```

## MongoDB notes

Use a standard self-hosted MongoDB connection string such as:

```bash
mongodb://username:password@host:27017/clinic-management?authSource=admin
```

For local development you can also use:

```bash
mongodb://127.0.0.1:27017/clinic-management
```

## S3-compatible storage notes

The media collection is already configured for provider-neutral S3-compatible storage.
It works with providers like:
- MinIO
- Cloudflare R2
- DigitalOcean Spaces
- other S3-compatible endpoints

Recommended defaults:
- keep `S3_FORCE_PATH_STYLE=true` for MinIO and most local setups
- use `S3_REGION=auto` for Cloudflare R2
- keep medical files private and use Payload's access-controlled download flow

## Deployment notes

For production, make sure you provide:
- a strong `PAYLOAD_SECRET`
- a reachable `DATABASE_URI`
- valid S3-compatible bucket credentials if you want cloud-backed uploads

You should also ensure:
- MongoDB backups are enabled
- bucket lifecycle and retention policies are configured as needed
- the app is placed behind your reverse proxy or domain
- uploaded files and database credentials are not exposed publicly
