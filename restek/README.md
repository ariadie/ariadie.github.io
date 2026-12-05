# Microsite UKM Rekayasa Teknologi UNY

Situs ringkas tentang UKM Rekayasa Teknologi (Restek) UNY, disusun sebagai bahan pendamping
sambutan Pembina pada Musyawarah Anggota 2026 (Aula FPTK Gedung Media, 5–6 Desember 2026).

Statis, tanpa build step, tanpa dependensi. Buka `index.html` langsung atau sajikan foldernya
apa adanya (`/restek/` di ariadie.github.io).

## Isi

| Berkas | Isi |
| --- | --- |
| `index.html` | Profil, lima divisi, sorotan prestasi, tiga pesan Pembina, Gedung Restek, agenda Musyang |
| `prestasi.html` | Arsip 35 catatan prestasi 2013–2026, bisa difilter per divisi |
| `sambutan.html` | Draf sambutan 5 menit (± 669 kata), kartu data, catatan panggung, versi padat 90 detik |
| `assets/restek.css` | Seluruh gaya, termasuk tema cetak |
| `assets/restek.js` | Animasi masuk, sorot menu, filter arsip, penghitung kata sambutan |

## Sumber data

- Profil, visi-misi, lima divisi: <https://restek-uny.id/profil>
- Prestasi 2026: DKA UNY (`dka.uny.ac.id/node/277`) untuk SEM Qatar; berita UNY untuk KRAI, KRTI,
  KMHE; hasil resmi penyelenggara (`results.sem-app.com`) untuk verifikasi angka 535 km/L.
- Prestasi 2025 dan sebelumnya: berita UNY, situs Garuda UNY (`garudauny.id`), INFINITE
  (`infiniteuny.id`), pemberitaan nasional, dan arsip UNY Community.
- Rancang Bangun / KJI–KBGI: berita DKA UNY dan FT UNY (2026), RRI (2025), berita UNY (2024, 2022),
  Prodi PTSP FT UNY (2023), serta rilis FT UNY untuk KJI XII 2016 dan KBGI VI 2014. Daftar pemenang
  resmi KJI/KBGI tersedia di `kjikbgi.kemdiktisaintek.go.id`.
- Gedung: berita UNY "UNY Resmikan Prasarana dan Sarana Baru…" (31 Desember 2024) dan Laporan
  Dekan Fakultas Teknik 2024.
- Pengurus 2026: `Pengurus UKM Rekayasa Teknologi Tahun 2026.pdf` (55 nama).

### Kanal media sosial (diperiksa 5 Desember 2026)

| Akun | Alamat |
| --- | --- |
| UKM Instagram | `instagram.com/ukmrestekuny` |
| UKM TikTok | `tiktok.com/@restekuny` |
| UKM X | `x.com/ukmrestekuny` |
| UKM YouTube | `youtube.com/channel/UCFsmp94ESpSeBJS9MsZEltQ` (kanal "RESTEK UNY") |
| UKM LinkedIn | `linkedin.com/company/ukm-restek-uny` |
| Garuda UNY | `instagram.com/garudauny`, `garudauny.id` |
| Robotika | `instagram.com/unyrobotics`, `linkedin.com/company/uny-robotics-team` |
| Rancang Bangun | `instagram.com/drb_uny`, `linkedin.com/company/divisi-rancang-bangun` |
| INFINITE | `instagram.com/infinite.uny`, `infiniteuny.id` |
| Ativator | `instagram.com/ativator_uny`, `linkedin.com/company/ativator-uny` |

Handle Instagram diverifikasi dengan membuka tiap profil (nama akun cocok). `ttg-uny.site`
(tercantum di LinkedIn Ativator) sudah mati — jangan dipasang.

### Tanggal berdiri

Situs memakai **27 Maret 2001**, mengikuti halaman profil resmi UKM (`restek-uny.id/profil`), dan
setiap penyebutannya diberi keterangan **"(menurut profil UKM)"** karena angka ini tidak
terverifikasi dokumen.

Catatan pembanding (jangan dihapus — dipakai bila ada yang mempertanyakan):

- LPM Ekspresi, 9 Agustus 2012: UKM Restek disebut "baru terbentuk beberapa waktu lalu".
- Tulisan pengurus angkatan 2013 (13 Maret 2015): diundang pada "ulang tahun restek yang ke-tiga".
- UNY Community (2018): "berdiri semenjak 12 Maret 2012".
- U-NITECH dan UNITY, kompetisi tahunan Restek, mulai digelar 2012.

Artinya sumber-sumber sezaman mengarah ke **12 Maret 2012**, sementara profil UKM menyebut 2001
(mungkin merujuk cikal bakal atau salah tulis). Bila UKM menerbitkan SK pendirian, perbarui angka
di tiga tempat pada `index.html` (hero, paragraf profil, daftar fakta), statistik tahun berdiri,
catatan di bawah ticker, dan kalimat penutup `sambutan.html` — lalu hapus keterangan "(menurut
profil UKM)".

## Catatan yang perlu diverifikasi sebelum dipublikasikan

1. **Klaim "satu-satunya UKM di UNY yang memiliki gedung lima lantai"** berasal dari keterangan
   Pembina, bukan dari dokumen resmi. Situs menuliskannya sebagai klaim Pembina.
2. **Pemanfaatan lantai 3 dan 5** pada diagram gedung ditulis generik ("ruang divisi") karena
   sumber publik hanya menyebut lantai 1–2 (Garuda UNY) dan lantai 4 (INFINITE).
3. **Prestasi 2024 (KRAI Juara 1)** dirujuk dari pemberitaan sekunder; bila arsip resmi UKM
   menyebut lain, perbarui barisnya.
4. **Kepemilikan tim KJI/KBGI oleh DRB** mengikuti penyebutan resmi pada berita 2024–2026; untuk
   2014–2022, nama tim (Bimasena, Wisanggeni, BS Anagata) dipakai sebagai penanda DRB. Bila ada
   tim dari prodi lain di tahun yang sama, pisahkan atribusinya.

## Cara memperbarui prestasi

Tambahkan satu `<article class="record" data-division="…">` di grup tahun yang sesuai pada
`prestasi.html`. Nilai `data-division`: `garuda`, `robotika`, `drb`, `infinite`. Jangan lupa
memperbarui angka pada `<b data-count>` dan menautkan sumbernya di `record__meta`.

## Cetak sambutan

`sambutan.html` punya gaya cetak: navigasi, footer, dan tombol disembunyikan otomatis.
Gunakan Ctrl+P → simpan PDF bila ingin naskah versi kertas.

## QA

```bash
# dari root repo (butuh Node >= 22 untuk glob html-validate)
npx html-validate restek/index.html restek/prestasi.html restek/sambutan.html
```
