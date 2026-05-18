# TPA - Sinonim & Antonim

Website pembelajaran Persiapantubel untuk latihan TPA verbal dengan materi sinonim, antonim, flipcard, tes A-D, progress chart, dan ringkasan SuperAdmin.

## Scope

- 100 kelompok sinonim.
- 100 kelompok antonim.
- 20 paket belajar, masing-masing 10 soal.
- 200 soal pilihan A-D dengan pembahasan Bahasa Indonesia.
- Dashboard, Pencarian, Materi, Flipcard, Tes, dan SuperAdmin summary.
- Progress demo tersimpan di browser localStorage.
- Content integrity tests, smoke tests, dan accessibility tests.

## Scripts

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
npm run test:content
npm run test:e2e
npm run test:a11y
```

## Production Notes

Rilis awal ini adalah static MVP. localStorage hanya untuk demo progress. Untuk penggunaan siswa nyata, fase berikutnya harus menambahkan auth, database, attempt snapshots, role checks, SuperAdmin reset, dan audit logs.

## Documentation

- `docs/grand-design.md`
- `docs/content-curation-guide.md`
- `docs/next-actions.md`
- `docs/session-log.md`
