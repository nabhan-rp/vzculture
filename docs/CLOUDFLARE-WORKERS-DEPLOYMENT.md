# Panduan Deploy Cloudflare Workers + OpenNext — VZ Culture (`culture.vz.gay`)

VZ Culture menggunakan metode build dan deploy **OpenNext Cloudflare Workers** yang identik dengan **`nabhan-rp/vzlibrary`**, **`nabhan-rp/vzfithealth`**, dan **`nabhan-rp/vzbuilder`**:

- **Worker Name**: `vzculture`
- **Entrypoint**: `cloudflare/worker-culture.mjs` (membungkus `.open-next/worker.js`)
- **Subdomain Utama**: `culture.vz.gay` (`routes = [{ pattern = "culture.vz.gay/*", zone_name = "vz.gay" }]`)
- **Compatibility Flags**: `nodejs_compat`, `global_fetch_strictly_public`
- **Compatibility Date**: `2026-03-01`
- **CPU Limit**: `30000` ms (`[limits] cpu_ms = 30000`)

## 1. Konfigurasi Cloudflare Workers Builds (Git Integration)

Atur kolom **Builds → Build configuration** di Cloudflare Dashboard sama persis seperti `vzlibrary`:

- **Build command**: `npm run cf:build`
- **Deploy command**: `npx wrangler deploy`
- **Root directory**: `/`
- **Exclude paths**: `node_modules/**, .git/`

## 2. Provisioning Database D1 (`DB_CULTURE`) & KV (`CULTURE_CACHE_KV`)

Pada deploy Git pertama, blok `[[d1_databases]]` dan `[[kv_namespaces]]` di `wrangler.toml` sengaja dikomentari agar `npx wrangler deploy` langsung berhasil tanpa error UUID 404. Setelah Worker aktif, buat resource di region **Asia-Pacific (APAC)**:

```bash
npm run db:provision-d1
npx wrangler d1 execute vz_culture_db --remote --file=cloudflare/schema-culture.sql
npx wrangler kv namespace create vzculture-cache-kv
```

## 3. Migrasi Akun VZ (`accounts.vz.gay`) & Ringkasan Internal (`myaccount.vz.gay`)

VZ Culture menggunakan **OIDC Authorization Code + PKCE (S256)** langsung ke **`https://accounts.vz.gay`** (tanpa `@auth0/auth0-spa-js`):

1. **Daftarkan klien OIDC di `vzaccounts` (`oauth_clients`)**:
   - `client_id`: `vzculture` (atau sesuaikan `NEXT_PUBLIC_VZ_OIDC_CLIENT_ID`)
   - `client_type`: `public`
   - `redirect_uris`: `["https://culture.vz.gay/auth/callback"]`
   - `allowed_scopes`: `["openid", "profile", "email"]`
2. **Atur Secret Internal RPC**:
   ```bash
   npx wrangler secret put INTERNAL_RPC_SECRET
   ```
   Gunakan nilai `INTERNAL_RPC_SECRET` yang sama persis dengan `vzaccounts`, `vzdashboard` (`myaccount.vz.gay`), dan `vztour`.
3. **Aktifkan Service Binding `VZACCOUNTS`** di `wrangler.toml` setelah Worker `vzaccounts` dideploy (selama belum aktif, verifikasi JWKS & `/oauth/userinfo` otomatis menggunakan HTTPS ke `https://accounts.vz.gay`).
4. **Endpoint Internal Read-Only (`GET /internal/v1/user-summary`)**:
   - Memverifikasi header `X-VZ-Internal-Secret` secara *constant-time*.
   - Membaca `X-VZ-User-Sub`, `X-VZ-Legacy-Sub`, `X-VZ-User-Email`, dan `X-VZ-Mail` (`X-VZ-User-VzMail`).
   - Menjalankan query `SELECT` berparameter *strictly read-only* terhadap `vz_culture_db` dan kompatibel dengan pemanggilan Service Binding dari `myaccount.vz.gay` (`VZCULTURE`) maupun `vztour` (`VZCULTURE_SERVICE`).
