# Grand Design - Website TPA Sinonim Antonim

Last updated: 2026-05-18

## 1. Ringkasan Produk

`Website-TPA-Sinonim-Antonim` adalah aplikasi belajar mandiri untuk siswa Bimbel Persiapantubel agar mereka meningkatkan penguasaan kosakata TPA verbal melalui latihan sinonim dan antonim.

Nama siswa yang direkomendasikan:

`TPA - Sinonim & Antonim`

Karakter produk: cockpit belajar yang tenang, padat, dan langsung ke progres belajar. Produk ini bukan landing page dan bukan dashboard dekoratif.

## 2. Tujuan Utama

1. Membantu siswa memahami hubungan makna kata melalui sinonim dan antonim.
2. Melatih active recall dengan flipcard.
3. Menguji penguasaan melalui soal A-D dengan pembahasan bahasa Indonesia.
4. Menampilkan progress belajar yang jelas dan tidak hanya bergantung pada warna.
5. Menyiapkan fondasi agar produk bisa masuk ke `Ekosistem Persiapantubel`.

## 3. Target Pengguna

Primary user:

- Siswa Bimbel Persiapantubel yang sedang mempersiapkan TPA verbal.

Operational user:

- SuperAdmin/tutor Persiapantubel yang mengelola konten, siswa, attempt, dan progres.

## 4. Prinsip Produk

1. Mulai dari kebutuhan belajar, bukan dari tampilan.
2. Gunakan satu sumber konten untuk `Materi`, `Flipcard`, `Tes`, dan `Pencarian`.
3. Setiap soal sinonim/antonim harus sense-bound agar hanya ada satu jawaban terbaik.
4. Hindari soal salinan dari internet, buku, atau tes resmi.
5. Gunakan rujukan resmi untuk makna kata, terutama KBBI VI Daring dan Tesaurus Tematis Badan Bahasa.
6. Kunci attempt hanya setelah final submit.
7. Siswa tidak bisa mengulang sendiri setelah submit; reset hanya oleh SuperAdmin.
8. Progress operasional untuk siswa nyata harus server-side, bukan hanya localStorage.
9. SuperAdmin production harus punya auth, role check, database, dan audit log.

## 5. Modul Aplikasi

### Dashboard

Dashboard adalah layar pertama. Isinya:

- total kelompok sinonim aktif;
- total kelompok antonim aktif;
- progress flipcard dibuka/belum dibuka;
- progress tes belum mulai/draft/submitted;
- skor terakhir;
- paket berikutnya;
- tombol lanjut belajar.

Progress chart wajib punya label dan angka, bukan warna saja.

### Pencarian

Pencarian adalah lookup global untuk semua kata aktif.

Search field mencakup:

- kata utama;
- kata sinonim;
- kata antonim;
- makna bahasa Indonesia;
- kelas kata;
- tingkat kesulitan;
- tag topik.

Output minimal:

- kata utama;
- relasi makna: sinonim atau antonim;
- kelompok/paket;
- makna ringkas;
- kata terkait.

### Materi

Materi adalah ruang belajar terstruktur.

Struktur awal:

- `Sinonim 01` sampai `Sinonim 10`.
- `Antonim 01` sampai `Antonim 10`.
- Setiap paket berisi 10 kelompok.

Field minimal kelompok sinonim:

- `headword`;
- `synonyms`;
- `meaning`;
- `partOfSpeech`;
- `register`;
- `difficulty`;
- `usageNote`;
- `commonTrap`.

Field minimal kelompok antonim:

- `headword`;
- `antonyms`;
- `meaning`;
- `oppositionType`: `gradable`, `complementary`, `converse`, atau `contextual`;
- `partOfSpeech`;
- `difficulty`;
- `usageNote`;
- `commonTrap`.

### Flipcard

Flipcard berfungsi untuk active recall.

Sisi depan:

- kata utama;
- hint netral seperti kelas kata atau tingkat kesulitan;
- tidak menampilkan jawaban sinonim/antonim lengkap.

Sisi belakang:

- jawaban utama;
- alternatif relasi makna yang valid;
- makna ringkas;
- catatan pemakaian;
- jebakan umum.

Interaksi:

- klik/tap atau keyboard untuk reveal;
- progress dihitung saat kartu pertama kali dibuka;
- animasi pendek berbasis `transform`/`opacity`;
- dukung `prefers-reduced-motion`;
- dimensi kartu stabil agar layout tidak melompat.

### Tes

Tes berisi soal pilihan ganda A-D.

Format soal sinonim:

```text
Pilih sinonim paling tepat dari kata berikut: "abstrak".
A. nyata
B. konkret
C. konseptual
D. biasa
```

Format soal antonim:

```text
Pilih antonim paling tepat dari kata berikut: "stabil".
A. ajek
B. mantap
C. goyah
D. tetap
```

Ketentuan:

- 4 opsi A-D;
- satu jawaban benar;
- pembahasan bahasa Indonesia;
- skor benar +1, salah 0, kosong 0;
- draft tersimpan sebelum final submit;
- attempt terkunci setelah final submit;
- siswa tidak bisa mengulang sendiri;
- SuperAdmin dapat reset attempt dengan audit log.

Distractor harus satu kelas kata dan cukup masuk akal. Jangan memakai opsi yang terlalu jelas salah, berbeda kelas kata, atau sama-sama benar.

### SuperAdmin

SuperAdmin MVP boleh berupa summary operasional jika belum ada auth/database.

SuperAdmin production minimal:

- login SuperAdmin;
- student management;
- import siswa;
- reset password;
- reset submitted attempt;
- content bank CRUD;
- package CRUD;
- question/option/explanation CRUD;
- publish/unpublish;
- audit log.

Jangan membuat CRUD palsu client-only yang terlihat production-ready.

## 6. Content Architecture

### Target Konten Awal

- 100 kelompok kata yang saling bersinonim.
- 100 kelompok kata yang saling berantonim.
- 200 soal A-D.
- 20 paket, masing-masing 10 soal.

Rekomendasi tier:

- `Core`: kata umum TPA verbal yang penting.
- `Exam-support`: kata akademik, administratif, dan formal yang sering muncul dalam konteks tes.
- `Extended`: kata lebih sulit atau jarang tetapi masih relevan.

### Data Fields

Lexical entry:

- `id`;
- `term`;
- `normalizedTerm`;
- `partOfSpeech`;
- `meaning`;
- `register`;
- `difficulty`;
- `tier`;
- `tags`;
- `usageNote`;
- `sourceEvidence`;
- `isPublished`;
- `createdAt`;
- `updatedAt`.

Relation group:

- `id`;
- `type`: `synonym` atau `antonym`;
- `headwordId`;
- `relatedEntryIds`;
- `relationNote`;
- `senseBoundary`;
- `commonTrap`;
- `packageSlug`;
- `order`;

Question:

- `id`;
- `packageSlug`;
- `relationGroupId`;
- `prompt`;
- `options`;
- `correctOption`;
- `explanation`;
- `difficulty`;
- `sourceEvidence`;

Attempt:

- `id`;
- `userId`;
- `packageSlug`;
- `status`: `draft` atau `submitted`;
- `answers`;
- `score`;
- `submittedAt`;
- `questionSnapshot`;

## 7. Package Model

MVP package plan:

- `Sinonim 01` sampai `Sinonim 10`: 100 synonym groups.
- `Antonim 01` sampai `Antonim 10`: 100 antonym groups.
- Setiap package memuat 10 items.

Materi, Flipcard, dan Tes harus mengambil isi package dari source of truth yang sama.

## 8. UI/UX Direction

Product type: education learning cockpit untuk siswa bimbel.

Visual direction:

- neutral paper background;
- deep ink text;
- deep teal/forest primary accent;
- warm amber/coral secondary accent;
- success/danger hanya untuk status semantik;
- radius konsisten 8px;
- tidak memakai decorative orb, bokeh, gradient hero, atau generic AI card grid.

Typography:

- body: Atkinson Hyperlegible atau Plus Jakarta Sans;
- numeric/status: DM Mono;
- body minimal 16px;
- line length materi maksimal sekitar 65ch.

Navigation:

- sidebar utama dengan icon + label;
- active state jelas dengan `aria-current`;
- package rail untuk `Materi`, `Flipcard`, dan `Tes`;
- package rail dipaginasi 10 paket per halaman;
- sticky sidebar/rail hanya di desktop;
- mobile memakai normal document flow.

Accessibility:

- color contrast minimal WCAG AA;
- focus ring terlihat;
- semua icon-only button punya `aria-label`;
- filter/toggle memakai `aria-pressed`;
- collapse memakai `aria-expanded`;
- result count pencarian memakai `aria-live`;
- semua interaksi utama bisa keyboard.

## 9. Technical Direction

Default future stack:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- lucide-react.
- Vitest untuk content/integrity tests.
- Playwright untuk smoke, accessibility, dan visual checks.
- axe untuk accessibility.
- PostgreSQL untuk production persistence.
- Drizzle ORM default kecuali kebutuhan berubah.
- Zod untuk validasi input.

Catatan Next.js:

- Baca guide Next.js di `node_modules/next/dist/docs/` sebelum coding karena versi proyek bisa punya breaking changes.
- Default ke Server Components.
- Gunakan `'use client'` hanya untuk state, event handlers, browser API, flipcard interaktif, quiz draft, dan localStorage fallback.

## 10. Persistence Boundary

Static MVP:

- boleh memakai localStorage untuk viewed flipcards, draft answers, dan submitted demo results;
- storage key harus versioned jika schema jawaban berubah.

Production:

- login siswa;
- server-side sessions;
- password hashing;
- progress database-backed;
- attempt snapshots;
- final submit lock server-side;
- role check untuk SuperAdmin;
- audit log untuk reset dan perubahan sensitif.

## 11. Verification Plan

Minimum verification untuk implementasi kode:

- `npm run typecheck`;
- `npm run lint`;
- `npm run build 2>&1 | tail -25`;
- content/integrity tests;
- smoke tests desktop/mobile;
- accessibility tests;
- browser screenshot checks untuk UI signifikan;
- `git diff --check`.

Content verification:

- jumlah 100 synonym groups dan 100 antonym groups;
- ID unik;
- tidak ada term duplikat yang membingungkan;
- setiap soal punya satu jawaban benar;
- opsi distractor satu kelas kata;
- pembahasan bahasa Indonesia tersedia;
- source evidence tersedia;
- tidak ada soal copyrighted yang disalin.

## 12. Implementation Phases

Phase 0 - selesai pada sesi awal:

- prompt analysis;
- refined prompt;
- grand design;
- content curation guide;
- project start/update skills.

Phase 1 - scaffold static MVP:

- create Next.js project;
- implement app shell;
- implement static content shape;
- implement Dashboard, Pencarian, Materi, Flipcard, Tes, SuperAdmin summary.

Phase 2 - content bank:

- curate 100 synonym groups;
- curate 100 antonym groups;
- generate 200 A-D questions;
- add content integrity tests.

Phase 3 - UX hardening:

- responsive layout;
- keyboard and screen-reader behavior;
- progress chart;
- smoke/a11y/visual checks.

Phase 4 - production persistence:

- auth;
- PostgreSQL;
- server-side progress;
- attempt snapshots;
- SuperAdmin reset and audit logs.

Phase 5 - ecosystem readiness:

- shared identity direction;
- ecosystem navigation;
- project registry for future Persiapantubel portal.

