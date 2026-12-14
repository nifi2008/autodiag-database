# AutoDiag Pro Admin Panel

A server-side GitHub OAuth admin panel for editing the public vehicle catalogs, uploading vehicle photos and publishing versioned vehicle data packages.

## Security / prerequisites
- Node.js 20+
- Redis (required for server-side sessions; the panel refuses to start without it)
- HTTPS reverse proxy
- A GitHub OAuth App with callback URL `https://YOUR_ADMIN_HOST/auth/callback`
- The OAuth App must have repository access to `nifi2008/autodiag-database`
- Explicit GitHub usernames in `ADMIN_GITHUB_USERS`

Never place a GitHub token or OAuth client secret in browser JavaScript. Tokens are held server-side in Redis-backed sessions. Use a dedicated GitHub account or GitHub App with the narrowest repository permissions practical. Rotate OAuth credentials if exposed.

## Setup
1. Copy `.env.example` to `.env` and fill every value.
2. Create a GitHub OAuth App; set its callback URL exactly as above.
3. Add only trusted GitHub usernames to `ADMIN_GITHUB_USERS`.
4. Run `npm install express express-session connect-redis redis helmet express-rate-limit multer octokit`.
5. Run `npm start` behind an HTTPS reverse proxy.
6. Open the panel, sign in with an allowlisted GitHub account.

## Features
- Edit/save IKCO and SAIPA catalog JSON.
- Upload a vehicle image (JPG/PNG/WebP, max 8 MB).
- Publish a vehicle package JSON after including at least one source.
- Package SHA-256 and size are generated server-side.
- Catalog hashes and dataset version are regenerated in `manifest.json`.

## Data publishing contract
A vehicle entry needs: `id`, `name_fa`, `name_en`, `status`, optional image fields and package fields. Only entries with `status: "verified"` and a published package can be downloaded by the app.

A package must contain `vehicle_id`, `manufacturer_id`, `package_version`, `content`, and a non-empty `sources` array. Use the schema at `schemas/vehicle-package.schema.json`. Technical claims without a trustworthy source must remain draft/unpublished.

## App update metadata
The Android app reads `app-update.json` from the repository root. Before publishing a release, update `version_code`, `version_name`, `apk_url`, and the exact SHA-256 of the signed APK. The app rejects an APK if the hash is absent or mismatched.

## Operational notes
- GitHub commits are made directly to the configured branch. For production, protect `main` and adapt the panel to create pull requests instead of direct commits.
- Keep Redis private and authenticated.
- Back up Redis and repository content.
- Do not upload proprietary service manuals or copyrighted wiring diagrams unless you have permission to redistribute them.
