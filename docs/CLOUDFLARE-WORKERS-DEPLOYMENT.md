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

> Catatan: `scripts/build.mjs` juga sudah mendukung proteksi ganda (`NEXT_PRIVATE_STANDALONE` + `VZ_OPENNEXT_INNER_BUILD`) sehingga baik `npm run cf:build` maupun fallback `npm run build` di lingkungan `WORKERS_CI=1` akan menghasilkan bundle `.open-next/` tanpa rekursi.

## 2. Provisioning Database D1 (`DB_CULTURE`) & KV (`CULTURE_CACHE_KV`)

Pada deploy Git pertama, blok `[[d1_databases]]` dan `[[kv_namespaces]]` di `wrangler.toml` sengaja dikomentari agar `npx wrangler deploy` langsung berhasil tanpa error UUID 404. Setelah Worker aktif, buat resource di region **Asia-Pacific (APAC)**:

### Cara Otomatis (CLI)
```bash
npm run db:provision-d1
npx wrangler d1 execute vz_culture_db --remote --file=cloudflare/schema-culture.sql
npx wrangler kv namespace create vzculture-cache-kv
```

### Cara GUI (Cloudflare Dashboard)
1. Buka **Storage & Databases → D1 SQL Database → Create** (Region: **APAC**, nama: `vz_culture_db`).
2. Buka **Workers & Pages → vzculture → Settings → Bindings** atau buka komentar `[[d1_databases]]` di `wrangler.toml` lalu tempel UUID `database_id` untuk binding `DB_CULTURE`.
3. (Opsional) Buat KV Namespace `vzculture-cache-kv` dan ikat ke binding `CULTURE_CACHE_KV`.

`lib/d1Router.ts` mendukung *Zero-Friction Auto-DDL*, sehingga tabel juga dipastikan tersedia otomatis pada request pertama.

## 3. Service Bindings Ekosistem `vz.gay`

`wrangler.toml` sudah mengikat 4 Worker ekosistem di akun Cloudflare yang sama (identik dengan `vzlibrary`):
- `WORKER_SELF_REFERENCE` → `vzculture`
- `VZLIBRARY_SERVICE` → `vzlibrary`
- `VZBUILDER_SERVICE` → `vzbuilder`
- `VZDESK_SERVICE` → `vzdesk`
- `VZLINKS_SERVICE` → `vzmail`

## 4. Konfigurasi Auth0 (`accounts.vz.gay`)

Tambahkan URL berikut pada **Auth0 Dashboard → Applications → VZ Apps Ecosystem (`PqjsixbM2v5m1x9BWakveyXx8GuXj0Im`) → Settings**:
- **Allowed Callback URLs**: `https://culture.vz.gay, http://localhost:3000`
- **Allowed Logout URLs**: `https://culture.vz.gay, http://localhost:3000`
- **Allowed Web Origins**: `https://culture.vz.gay, http://localhost:3000`

## 5. Endpoint SEO, AI Crawler & Cron

- `/llms.txt`, `/llms-full.txt`, `/llms`, `/llms-full`
- `/llvm.txt`, `/llvm-full.txt`, `/llvm`, `/llvm-full`
- `/robots.txt`, `/sitemap.xml`, `/humans.txt`
- `/api/pwa-manifest?portal=culture`
- Cron Trigger `*/15 * * * *` menghangatkan `/api/health-feeds` dan `/api/environment?city=yogyakarta`.
