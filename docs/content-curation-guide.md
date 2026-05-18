# Content Curation Guide - Website TPA Sinonim Antonim

Last updated: 2026-05-18

## 1. Tujuan Kurasi

Konten harus membantu siswa mengenali relasi makna kata secara tepat, bukan sekadar menghafal pasangan kata. Setiap item harus punya batas makna yang jelas agar soal pilihan ganda hanya memiliki satu jawaban terbaik.

## 2. Rujukan Utama

Prioritas rujukan:

1. KBBI VI Daring Badan Bahasa.
2. Tesaurus Tematis Bahasa Indonesia Badan Bahasa.
3. Materi internal Persiapantubel yang legal.
4. Sumber pendukung tepercaya untuk penggunaan umum, hanya bila diperlukan.

Larangan:

- Jangan menyalin soal resmi atau soal internet secara langsung.
- Jangan menyalin definisi panjang dari KBBI atau tesaurus.
- Jangan mengklaim kata pernah muncul dalam TPA/OTO Bappenas tanpa bukti legal.

## 3. Prinsip Sinonim

Satu kelompok sinonim harus memuat kata yang berada dalam sense yang sama atau sangat dekat.

Contoh struktur:

```ts
{
  id: "syn-abstrak",
  type: "synonym",
  headword: "abstrak",
  relatedTerms: ["konseptual", "teoretis"],
  meaning: "berkaitan dengan gagasan atau konsep, bukan benda konkret",
  partOfSpeech: "adjective",
  difficulty: "core",
  commonTrap: "Jangan disamakan dengan 'abstraksi' sebagai proses berpikir.",
}
```

Quality rules:

- Related terms harus satu kelas kata bila dipakai sebagai opsi tes.
- Jika kata punya banyak makna, pilih satu sense dan tulis `senseBoundary`.
- Jangan memasukkan sinonim terlalu longgar sebagai jawaban benar.
- Hindari kelompok dengan dua jawaban A-D yang sama-sama paling tepat.

## 4. Prinsip Antonim

Antonim harus diklasifikasikan agar hubungan lawannya jelas.

Jenis antonim:

- `gradable`: panas-dingin, besar-kecil.
- `complementary`: hidup-mati, benar-salah.
- `converse`: membeli-menjual, guru-murid.
- `contextual`: lawan makna yang hanya tepat dalam konteks tertentu.

Contoh struktur:

```ts
{
  id: "ant-stabil",
  type: "antonym",
  headword: "stabil",
  relatedTerms: ["goyah", "labil"],
  oppositionType: "gradable",
  meaning: "dalam keadaan tetap, mantap, atau tidak mudah berubah",
  partOfSpeech: "adjective",
  difficulty: "core",
  commonTrap: "'Ajek' adalah sinonim, bukan antonim.",
}
```

Quality rules:

- Pastikan headword dan antonim berada pada kelas kata yang sama.
- Untuk antonim gradual, pilih lawan yang paling lazim.
- Untuk antonim contextual, prompt atau explanation harus memberi konteks.
- Jangan mencampur antonim dan sekadar kata berbeda topik.

## 5. Question Design

Format sinonim:

```text
Pilih sinonim paling tepat dari kata berikut: "TERM".
A. ...
B. ...
C. ...
D. ...
```

Format antonim:

```text
Pilih antonim paling tepat dari kata berikut: "TERM".
A. ...
B. ...
C. ...
D. ...
```

Explanation minimal:

1. Makna ringkas headword.
2. Alasan jawaban benar.
3. Alasan distractor utama salah jika berpotensi membingungkan.
4. Catatan jebakan bila ada.

Distractor rules:

- Satu kelas kata.
- Mirip tingkat kesulitan.
- Tidak absurd.
- Tidak menjadi jawaban benar kedua.
- Tidak memberi pola jawaban mudah ditebak.

## 6. Package Plan

MVP:

- 10 paket `Sinonim`, masing-masing 10 soal.
- 10 paket `Antonim`, masing-masing 10 soal.
- Total 20 paket dan 200 soal.

Package labels:

- `Sinonim 01`, `Sinonim 02`, dan seterusnya.
- `Antonim 01`, `Antonim 02`, dan seterusnya.

Future option:

- Tambahkan paket campuran setelah siswa menyelesaikan paket dasar.
- Paket campuran harus menjaga prompt type eksplisit agar siswa tahu tugasnya, tetapi jangan membuat opsi jawaban terlalu mudah.

## 7. Source Evidence Fields

Setiap item wajib punya metadata:

```ts
{
  sourceType: "dictionary" | "thesaurus" | "internal" | "other",
  sourceName: "KBBI VI Daring",
  urlOrCitation: "https://kbbi.kemdikbud.go.id/",
  accessedAt: "2026-05-18",
  claimAllowed: false,
  sourceNote: "Used to verify meaning and part of speech; explanation is paraphrased.",
}
```

`claimAllowed` hanya `true` jika sumber mendukung klaim spesifik yang akan ditampilkan.

## 8. Content Integrity Tests

Tambahkan guard/test untuk:

- total synonym groups = 100;
- total antonym groups = 100;
- total questions = 200;
- package count = 20;
- package size = 10;
- unique IDs;
- no duplicate prompt term within same package;
- every question has 4 options;
- exactly one correct option;
- every explanation is non-empty;
- options share compatible part of speech;
- every item has source evidence;
- no imported/copyrighted test-question marker.

## 9. Tutor Review Checklist

Sebelum dipakai siswa:

- Periksa setiap makna headword.
- Periksa apakah jawaban benar benar-benar paling tepat.
- Periksa apakah distractor tidak ikut benar.
- Periksa pembahasan bahasa Indonesia.
- Tandai kata yang terlalu arkais, terlalu teknis, atau kurang relevan.
- Tandai kata yang perlu konteks tambahan.
- Pastikan tier `Core`, `Exam-support`, dan `Extended` proporsional.
