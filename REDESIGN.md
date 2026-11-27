# CilukBa — UI/UX Redesign Notes

Rombak total lapisan presentasi (visual, motion, layout, responsif). **Semua logika
bisnis tetap**: Supabase client, server actions (`src/actions/*`), session JWT,
middleware, Zod schema, pemakaian `argon2`, dan struktur route lama masih jalan.

---

## 1. Konsep desain

| Aspek | Sebelum | Sesudah |
| --- | --- | --- |
| Arah visual | Gelap + gradien ungu acak, banyak glow | "Memory archive in space": dark premium, aurora lembut, glassmorphism, film grain |
| Tipografi | Font sistem / Montserrat tak termuat | **Sora** (display) + **Manrope** (body) via `next/font` — self-hosted, tanpa layout shift |
| Warna | Hex lepas di tiap file | Token di `globals.css` + `tailwind.config.js` (`brand`, `glow`, `ink`) |
| Gerak | Zoom GSAP yang sulit dikontrol, animasi tak konsisten | Durasi/easing seragam (`--ease-smooth`), semua hormati `prefers-reduced-motion` |
| 3D | Datar (2D CSS) | CSS 3D nyata: orb + orbit foto di hero, tilt card, perspective stage timeline |
| Responsif | Banyak layout pecah di mobile (posisi absolut, ukuran fixed) | Mobile-first: rail desktop → bottom tab bar, grid adaptif, `100svh`, target sentuh ≥ 40px |

Struktur folder komponen baru:

```
src/components/
  fx/        BackdropFX · PageTransition · Reveal/Stagger · TiltCard · OrbScene
  layout/    TopNav · SiteFooter · AppShell (rail + bottom bar + search) · EditorShell
  landing/   Hero · Sections (marquee, cara kerja, galeri, audiens) · Closing (FAQ, CTA)
  journey/   TimelineJourney  (layar utama: scroll-driven orbit)
  reader/    YearReader       (halaman baca ala majalah, paper mode)
  auth/      AuthShell
  forms/     UploadField (drag & drop + preview)
  ui/        Logo · Field/SubmitButton
src/lib/
  data/      profile · timelines · posts  (adapter + fallback)
  format.js  tanggal ID, reading time, excerpt, inisial
  images.js  mediaUrl() resolver
  demo.js    dataset contoh
```

---

## 2. Yang berubah per halaman

### Landing (`/`)
- Hero baru: headline gradient + garis tangan (SVG stroke animation), **orb kaca 3D**
  dengan 3 orbit berisi foto yang berputar, parallax mengikuti pointer & scroll.
- Statistik ringkas, marquee kata, 3 kartu "cara kerja" dengan tilt 3D,
  galeri masonry dengan hover zoom, panel audiens, FAQ akordeon, CTA banner, footer.
- Navbar transparan → blur saat scroll, menu mobile dengan animasi hamburger.

### Auth (`/signin`, `/signup`)
- Split layout: panel cerita (tumpukan foto mengapung) + kartu form glass.
- Input dengan ikon, toggle password, **password strength meter** animatif,
  error inline per-field (bukan daftar liar), tombol state `pending` dengan spinner.
- Validasi & server action **tidak diubah** — hanya markup/visual.

### Timeline publik (`/timelines/[username]`) — layar "wow"
- Journey scroll-driven: satu viewport per tahun, sticky stage, foto masuk dengan
  blur→fokus + rotasi, angka tahun besar berganti dengan blur transition.
- Rail tahun di kanan (desktop) / dot indicator (mobile), progress bar di atas,
  navigasi keyboard ← →, parallax pointer di stage.
- Ring orbit berputar mengikuti progress scroll; `prefers-reduced-motion` mematikan
  rotasi/parallax.

### Reader (`/posts/[username]/[year]`)
- Mode "paper" (krem) yang kontras dengan bagian lain — seperti membuka buku.
- Angka tahun raksasa, meta (jumlah cerita, estimasi menit baca), tiap momen:
  foto parallax (y + scale) + teks staggered, caption tanggal mengambang.
- Navigasi tahun prev/next + tombol kembali; panel "ini halamanmu" muncul hanya
  untuk pemilik (dicek dari session di server).

### Dashboard (`/accounts`)
- Rail navigasi kiri (desktop) dengan tooltip + indikator aktif `layoutId`,
  bottom tab bar di mobile; **search overlay** (⌘/klik, Esc untuk tutup) memakai
  `searchUser` yang sudah ada.
- Kartu profil + 4 kartu statistik, grid kartu tahun dengan kolase 3 foto,
  tilt 3D, badge jumlah momen, aksi kelola/lihat/edit; empty state yang mengarahkan.

### Kelola tahun & editor (`/accounts/timeline/*`, `/accounts/post/*`, `/accounts/profile`)
- `EditorShell` konsisten: back link, kartu form, panel tips.
- **UploadField**: drag & drop, preview instan, validasi tipe/ukuran 5MB, tetap
  mengirim `<input type="file">` asli sehingga server action lama bekerja.
- Stepper tahun + preset tahun cepat; date input dibatasi ke tahun yang dipilih.
- Profil: banner gradient, avatar dengan tombol edit, pratinjau publik di sidebar.

---

## 3. Sistem animasi & aksesibilitas

- `Reveal` / `Stagger`: masuk saat masuk viewport (sekali), 0.7s, easing
  `cubic-bezier(.22,1,.36,1)`.
- `PageTransition`: cross-fade + blur halus antar route (App Router `usePathname`).
- Semua animasi memakai transform/opacity (GPU) — tidak ada layout thrash.
- `prefers-reduced-motion: reduce` → animasi/transisi hampir nol, parallax mati.
- Fokus terlihat (`:focus-visible`), skip-link "Lewati ke konten", target sentuh
  minimal 36–44px, kontras teks diperbaiki (teks sekunder ≥ 60% opacity).

---

## 4. Mode demo & fallback data

Project Supabase milik repo ini (`mppsjkhhkmkwzbcxwvwi.supabase.co`) sudah tidak
merespons (DNS mati), jadi UI tidak akan bisa dinilai tanpa data.

- `NEXT_PUBLIC_DEMO_MODE=1` → semua halaman memakai data contoh
  (`src/lib/demo.js`, foto di `public/demo/*`), middleware tidak memaksa login.
- Tanpa demo mode: `src/lib/data/*` tetap memanggil **server action asli**; jika
  Supabase gagal (project paused/offline), data contoh dipakai sebagai fallback
  agar layout tidak kosong. Begitu DB hidup lagi, data asli otomatis dipakai.

Jalankan:

```bash
cp .env.example .env.local   # isi kredensial
npm install
npm run dev
```

`.env.local` yang ada di workspace sudah berisi `NEXT_PUBLIC_DEMO_MODE=1` supaya
preview langsung jalan. Untuk produksi: set `NEXT_PUBLIC_DEMO_MODE=0`, isi
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SESSION_SECRET`,
lalu ubah key yang sebelumnya di-hardcode di `src/supabase/client.js` agar hanya
dibaca dari env.

---

## 5. Catatan teknis / perubahan struktur

- Dihapus (dead code / halaman rusak): `src/app/accounts/dashboard/*` (memakai
  `gsap` di server component), `src/app/components/{add,setting,zoomMoveComponent}.jsx`,
  `src/app/dummy.jsx`, `src/app/index.html`, `src/app/posts/page.jsx` (mockup
  hardcoded 1902px), `src/app/accounts/timeline/page.jsx` (tanpa params).
  `src/app/timelines/[username]/components/*` digantikan `TimelineJourney`.
- Komponen bersama baru: `Field`, `SubmitButton`, `Spinner`, `Logo` (SVG logo baru
  berbentuk aperture — `public/image/logo-white.png` tetap dipakai di tempat lama).
- `next.config.mjs`, `package.json`, `jsconfig.json`, `postcss.config.mjs` tidak
  diubah selain yang sudah ada (tidak ada dependency baru).
- Build bersih: `npx next build` ✅, `npx next lint` ✅ (0 warning).

### Ide lanjutan (opsional)
- Light mode / tema musiman.
- Share card OG image dinamis per tahun (`opengraph-image.js`).
- Upload multi-file sekaligus untuk momen.
- Mode "Play" otomatis untuk journey (autoscroll).
