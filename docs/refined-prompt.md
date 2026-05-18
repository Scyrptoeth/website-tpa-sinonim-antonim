# Refined Prompt - Website TPA Sinonim Antonim

Last updated: 2026-05-18

Gunakan prompt ini untuk menjalankan sesi grand design awal `Website-TPA-Sinonim-Antonim`.

---

Aktifkan dan terapkan skill berikut secara berurutan:

1. `/start-dev` untuk guardrail sesi pengembangan aplikasi baru.
2. `/gold-standar-tbi-persiapantubel` untuk standar aplikasi belajar Persiapantubel.
3. `/ui-ux-pro-max` dan `taste-ui` untuk UI/UX, aksesibilitas, responsive layout, visual system, dan anti-AI-slop.
4. `/skill-creator` untuk membuat skill proyek baru.
5. Skill Next.js/React terkait hanya saat masuk tahap implementasi kode.

Konteks proyek:

- Nama formal: `Website-TPA-Sinonim-Antonim`.
- Nama siswa yang direkomendasikan: `TPA - Sinonim & Antonim`.
- Owner: Bimbel Persiapantubel.
- Target user: siswa Bimbel Persiapantubel yang berlatih TPA verbal.
- Status sesi: brainstorming dan grand design, belum scaffolding app code.
- Dokumentasi proyek: `/Users/persiapantubel/Desktop/codex/persiapantubel/Website TPA Sinonim Antonim`.

Benchmark:

- Gunakan standar `/gold-standar-tbi-persiapantubel`.
- Amati pola produk dari `https://website-tbi-uncommon-nouns.vercel.app/`.
- Amati pola repo dari `https://github.com/Scyrptoeth/website-tbi-uncommon-nouns`.
- Adaptasi pola, jangan clone membabi buta.

Rancang website belajar dengan 6 sidebar utama:

1. `Dashboard`: progress, status belajar, dan next action.
2. `Pencarian`: lookup global semua kata aktif.
3. `Materi`: pembelajaran mandiri.
4. `Flipcard`: active recall.
5. `Tes`: soal pilihan ganda A-D, scoring, final submit, locked attempt, dan review pembahasan.
6. `SuperAdmin`: summary operasional pada MVP; CRUD nyata hanya setelah auth/database tersedia.

Konten awal:

- `Materi` menampilkan 100 kelompok kata yang saling bersinonim dan 100 kelompok kata yang saling berantonim.
- `Flipcard` memakai konten yang sama dengan `Materi`.
- `Tes` memakai source of truth yang sama dan menghasilkan:
  - 100 soal Sinonim.
  - 100 soal Antonim.
  - 4 opsi A-D.
  - satu jawaban benar.
  - kunci jawaban dan pembahasan bahasa Indonesia.
  - draft sebelum final submit.
  - tidak bisa mengulang setelah final submit, kecuali direset oleh SuperAdmin.

Rujukan konten:

- Prioritaskan KBBI VI Daring dan Tesaurus Tematis Bahasa Indonesia Badan Bahasa.
- Jangan menyalin soal resmi atau soal internet yang berisiko copyright.
- Jangan mengklaim kata pernah muncul di TPA/OTO Bappenas tanpa bukti legal dan terstruktur.
- Tulis pembahasan dengan parafrasa sendiri.

Output yang harus dibuat:

1. Analisis prompt.
2. Prompt yang telah disempurnakan.
3. Grand design proyek.
4. Panduan kurasi konten.
5. Next actions yang implementable.
6. Skill `/start-website-tpa-sinonim-antonim`.
7. Skill `/update-website-tpa-sinonim-antonim`.

Kriteria sukses:

- Dokumentasi berada di folder proyek yang ditentukan.
- Skill dibuat di `/Users/persiapantubel/.agents/skills`.
- Skill start memuat context loader, companion skills, project constants, product decisions, dan recommended next action.
- Skill update hanya aktif saat user eksplisit meminta update/save/wrap-up, dan mencatat latest update, session log, lessons learned, serta next actions.
- Skill divalidasi dengan `quick_validate.py`.
- Tidak ada commit, push, deploy, reset, atau remote change.

