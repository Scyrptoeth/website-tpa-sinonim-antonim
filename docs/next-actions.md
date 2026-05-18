# Recommended Next Actions - Website TPA Sinonim Antonim

Last updated: 2026-05-18

## P0 - Approve Code Root And Repository Name

Action: Tentukan lokasi code repo dan nama repository.

Note: Only the Markdown files listed in `SESSION-LOG.md` are canonical project documentation. Ignore unrelated files in the documentation folder unless the user explicitly says they belong to this project.

Recommendation:

- Local root: `/Users/persiapantubel/Documents/Codex/2026-05-18/website-tpa-sinonim-antonim`.
- Repository: `website-tpa-sinonim-antonim`.

Why: Dokumentasi dan skill sudah siap, tetapi implementasi belum boleh mengasumsikan path/repo tanpa keputusan eksplisit.

Acceptance criteria:

- Local root disetujui.
- Repo name disetujui.
- Apakah langsung GitHub/Vercel atau local-only MVP diputuskan.

## P0 - Build Initial Content Blueprint

Action: Buat schema final untuk `lexicalEntries`, `relationGroups`, `packages`, `questions`, `options`, dan `sourceEvidence`.

Why: Sinonim/antonim rawan multi-jawaban benar. Schema harus mengunci sense, kelas kata, source evidence, dan explanation sebelum konten dibuat massal.

Acceptance criteria:

- Schema TypeScript disetujui.
- Field wajib untuk source evidence, sense boundary, dan common trap tersedia.
- Integrity test plan dibuat.

## P0 - Curate Pilot Content

Action: Kurasi pilot 20 kelompok sinonim dan 20 kelompok antonim.

Why: Pilot kecil akan menguji apakah schema, format pembahasan, dan distractor design benar sebelum membuat 200 item.

Acceptance criteria:

- 40 groups punya source evidence.
- 40 questions punya 4 opsi A-D.
- Setiap soal punya satu jawaban benar.
- Tutor/user bisa menilai kualitas pedagogis sebelum ekspansi.

## P1 - Scaffold Static MVP

Action: Buat Next.js app berdasarkan pola benchmark Persiapantubel.

Why: Setelah schema dan pilot konten jelas, UI dapat dibangun sebagai slice lengkap tanpa menunggu database.

Acceptance criteria:

- App shell dengan 6 sidebar tersedia.
- Dashboard, Pencarian, Materi, Flipcard, Tes, dan SuperAdmin summary ada.
- localStorage hanya dipakai sebagai demo persistence.
- Build/typecheck/lint berjalan.

## P1 - Add Content And UX Verification

Action: Tambahkan content tests, smoke tests, accessibility tests, dan browser checks.

Why: Risiko utama proyek adalah kualitas konten dan UI belajar. Tes harus menangkap duplikasi, multi-correct answer, aksesibilitas, dan layout break.

Acceptance criteria:

- Content tests memvalidasi jumlah, opsi, kunci, dan explanation.
- Playwright smoke berjalan di desktop dan mobile.
- axe accessibility checks berjalan untuk core views.
- Screenshot checks ditambahkan setelah visual stabil.

## P2 - Plan Production Persistence

Action: Rancang auth, database, attempt snapshots, SuperAdmin reset, dan audit log.

Why: Requirement `tidak bisa mengulang` tidak kuat bila hanya localStorage. Untuk siswa nyata, attempt lock harus server-side.

Acceptance criteria:

- Database provider dipilih.
- Session/auth approach disetujui.
- Attempt snapshot dan audit log masuk schema.
- Tidak ada secret yang ditulis ke repo atau skill.
