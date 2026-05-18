# Prompt Analysis - Website TPA Sinonim Antonim

Last updated: 2026-05-18

## 1. Intent Utama

User ingin memulai proyek baru bernama `Website-TPA-Sinonim-Antonim` untuk mendukung siswa Bimbel Persiapantubel dalam latihan TPA verbal, khususnya:

1. Sinonim.
2. Antonim.

Sesi ini bukan sesi implementasi kode aplikasi. Boundary yang diminta adalah brainstorming, penyempurnaan prompt, grand design, dokumentasi awal, dan pembuatan skill proyek agar pengembangan berikutnya siap dimulai secara konsisten.

## 2. Skill Yang Wajib Dipakai

Skill yang diminta dan sudah dipakai sebagai dasar:

- `/start-dev`: guardrail sesi pengembangan aplikasi baru.
- `/gold-standar-tbi-persiapantubel`: standar aplikasi belajar Persiapantubel.
- `/ui-ux-pro-max`: standar UI/UX, aksesibilitas, responsive layout, visual system, dan anti-AI-slop.
- `/skill-creator`: pembuatan skill `start` dan `update` proyek.

Skill tambahan yang relevan untuk sesi implementasi berikutnya:

- `taste-ui`: arahan visual agar desain tidak generik.
- `next-best-practices`: Next.js App Router dan Server Component boundaries.
- `vercel-react-best-practices`: performa React/Next.
- `quality-gate`: pemeriksaan akhir sebelum handoff atau release.
- `git-workflow`: hanya jika user meminta branch, commit, push, PR, atau deploy.

## 3. Benchmark Yang Dipakai

Benchmark utama:

- Production website: `https://website-tbi-uncommon-nouns.vercel.app/`.
- GitHub repository: `https://github.com/Scyrptoeth/website-tbi-uncommon-nouns`.
- Gold standard local skill: `/Users/persiapantubel/.agents/skills/gold-standar-tbi-persiapantubel`.

Fakta benchmark yang relevan:

- Shell utama berisi `Dashboard`, `Pencarian`, `Materi`, `Flipcard`, `Tes`, `SuperAdmin`.
- Aplikasi memakai cockpit belajar, bukan landing page.
- `Materi`, `Flipcard`, dan `Tes` memakai source of truth yang sama.
- Tes mendukung draft, final submit, scoring, lock setelah submit, dan review.
- Progress demo masih localStorage; produksi masa depan perlu auth/database.
- Repo benchmark memakai Next.js 16, React 19, TypeScript, Tailwind CSS, Playwright, axe, dan lucide-react.

## 4. Rujukan Konten

Rujukan utama konten bahasa Indonesia:

- KBBI VI Daring Badan Bahasa untuk pemeriksaan lema, kelas kata, dan makna.
- Tesaurus Tematis Bahasa Indonesia Badan Bahasa untuk relasi sinonim, antonim, dan relasi makna lain.

Catatan penting:

- Jangan menyalin definisi panjang atau soal resmi/copyrighted.
- Gunakan rujukan sebagai basis verifikasi makna, lalu tulis pembahasan dengan parafrasa sendiri.
- Klaim "pernah keluar di TPA/OTO Bappenas" tidak boleh dipakai kecuali ada bukti legal dan terstruktur.

## 5. Keputusan Produk Awal

- Nama formal proyek: `Website-TPA-Sinonim-Antonim`.
- Nama siswa yang direkomendasikan: `TPA - Sinonim & Antonim`.
- Owner: Bimbel Persiapantubel.
- Target user utama: siswa Bimbel Persiapantubel yang berlatih TPA verbal.
- Target operasional: SuperAdmin/tutor Persiapantubel.
- Modul utama: `Dashboard`, `Pencarian`, `Materi`, `Flipcard`, `Tes`, `SuperAdmin`.
- Target konten awal:
  - 100 kelompok kata yang saling bersinonim.
  - 100 kelompok kata yang saling berantonim.
  - 200 soal pilihan ganda A-D dengan pembahasan bahasa Indonesia.
- Paket awal:
  - 20 paket total.
  - 10 paket Sinonim, masing-masing 10 soal.
  - 10 paket Antonim, masing-masing 10 soal.

## 6. Risiko Utama

1. Banyak sinonim/antonim bersifat sense-specific. Satu kata bisa punya beberapa makna, sehingga opsi benar bisa lebih dari satu jika konteks tidak dikunci.
2. Opsi jawaban A-D bisa tidak valid jika distractor terlalu jelas, berbeda kelas kata, atau juga benar secara makna.
3. Mengambil soal TPA dari internet berisiko copyright dan kualitas tidak stabil.
4. SuperAdmin client-only bisa terlihat seperti fitur produksi padahal tidak aman.
5. Progress dan no-repeat test tidak layak produksi bila hanya localStorage.
6. Desain bisa menjadi generic AI dashboard jika tidak mengikuti cockpit belajar Persiapantubel.

## 7. Klarifikasi Yang Sudah Diputuskan

Pertanyaan: Di mana skill baru dibuat?

Jawaban user: setuju dengan rekomendasi.

Keputusan:

- Skill start dibuat di `/Users/persiapantubel/.agents/skills/start-website-tpa-sinonim-antonim`.
- Skill update dibuat di `/Users/persiapantubel/.agents/skills/update-website-tpa-sinonim-antonim`.

