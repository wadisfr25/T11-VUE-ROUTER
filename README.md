# Tugas 11 - Front End Dasar (Vue)

## Identitas
- Nama : Wadis Freandly
- NIM  : F1D02310094
- Tema data : Destinasi wisata Nusa Tenggara Barat (NTB)

**Jelajah NTB** adalah aplikasi Vue 3 dengan Vue Router yang menampilkan 8 destinasi wisata di NTB. Aplikasi ini terdiri dari empat halaman (Beranda, Daftar Wisata, Detail Wisata, Tentang) ditambah halaman 404. Project dibuat dari awal dengan `create-vite` (template `vue`) di akar repository, lalu Vue Router dipasang dengan `npm install vue-router`.

## Cara Menjalankan

1. Pastikan Node.js sudah terpasang (diuji dengan Node v24.1.0 dan npm 11.3.0).
2. Install dependensi:
   ```bash
   npm install
   ```
3. Jalankan mode pengembangan:
   ```bash
   npm run dev
   ```
   Buka alamat yang muncul di terminal, yaitu `http://localhost:5173`.
4. Buat versi produksi (hasilnya ada di folder `dist/`):
   ```bash
   npm run build
   ```
   Hasil build bisa dicoba dengan `npm run preview` (alamat `http://localhost:4173`).

Versi paket: Vue 3.5, Vue Router 5.6 (API yang dipakai, yaitu `createRouter`, `createWebHistory`, `RouterLink`, `RouterView`, `useRoute`, dan `useRouter`, sama dengan Vue Router 4 di materi), Vite 8.

## Struktur Proyek

```text
T11-VUE-ROUTER/
├── index.html
├── package.json
├── vite.config.js
├── public/favicon.svg
├── screenshot/                    bukti pengujian
└── src/
    ├── main.js                    membuat aplikasi dan memasang router (app.use(router))
    ├── App.vue                    menu RouterLink, <RouterView />, dan footer nama/NIM
    ├── style.css                  gaya global
    ├── data/
    │   └── wisata.js              array wisataAwal (8 data)
    ├── router/
    │   └── index.js               daftar rute
    ├── components/
    │   └── KartuWisata.vue        satu kartu destinasi di halaman Daftar
    └── views/
        ├── BerandaView.vue
        ├── WisataView.vue         halaman Daftar
        ├── DetailWisataView.vue   halaman Detail (/wisata/:id)
        ├── TentangView.vue
        └── NotFoundView.vue       halaman 404
```

## Data

Data disimpan di [src/data/wisata.js](src/data/wisata.js) sebagai array `wisataAwal` berisi **8 destinasi** dengan **6 field**:

| Field | Tipe | Contoh |
|-------|------|--------|
| `id` | angka, unik | `2` |
| `nama` | teks | `Gili Trawangan` |
| `lokasi` | teks (kabupaten) | `Lombok Utara` |
| `kategori` | teks | `Pulau` |
| `aktivitas` | teks | `Snorkeling, menyelam, bersepeda keliling pulau` |
| `deskripsi` | teks | `Pulau terbesar di antara tiga gili ...` |

## Halaman dan Rute

| Rute | Halaman | Isi |
|------|---------|-----|
| `/` | Beranda (`BerandaView.vue`) | Sambutan singkat dan tautan ke daftar wisata (serta ke Tentang) |
| `/wisata` | Daftar (`WisataView.vue`) | Seluruh data ditampilkan sebagai kartu dengan `v-for` dan `:key="wisata.id"`; setiap kartu punya tautan "Lihat detail" ke `/wisata/:id` |
| `/wisata/:id` | Detail (`DetailWisataView.vue`) | Semua field satu destinasi. Id diambil dari `useRoute()` lalu diubah dengan `Number()`. Bila id tidak ada (mis. `/wisata/999`), tampil pesan "Destinasi tidak ditemukan" dan tautan kembali ke daftar |
| `/tentang` | Tentang (`TentangView.vue`) | Nama, NIM, tema, serta jumlah destinasi (`wisataAwal.length`) dan jumlah kategori, keduanya dihitung dari array |
| `/:pathMatch(.*)*` | 404 (`NotFoundView.vue`) | Pesan halaman tidak ditemukan beserta alamat yang dibuka, dan tautan ke Beranda |

Catatan navigasi:
- Menu di atas berisi `RouterLink` ke Beranda, Daftar Wisata, dan Tentang. Tautan yang aktif diberi gaya berbeda lewat kelas `router-link-active` (latar hijau, teks putih).
- Karena `/wisata/:id` adalah rute terpisah dari `/wisata`, kelas aktif untuk menu Daftar Wisata di halaman detail ditambahkan dengan `:class` saat `route.name === 'detail-wisata'`.
- Semua perpindahan halaman memakai `RouterLink`, kecuali tombol "Kembali ke daftar" di halaman detail yang memakai `router.push({ name: 'wisata' })`. Tidak ada `<a href>` biasa.

## Pengujian

Pengujian dijalankan saat `npm run dev` aktif, di browser Microsoft Edge (mode headless lewat skrip Playwright, yang juga mengambil screenshot). Nama dan NIM tampil di footer setiap halaman.

| No | Skenario | Hasil yang diharapkan | Hasil |
|----|----------|-----------------------|-------|
| 1 | Pindah halaman lewat menu (Beranda, Daftar Wisata, Tentang, kembali ke Beranda) | Konten berganti tanpa muat ulang halaman, dan tautan aktif berubah | Berhasil. Tautan aktif selalu sesuai halaman. Dokumen HTML hanya diminta **1 kali** selama perpindahan, dan variabel penanda yang dipasang di `window` sebelum berpindah masih ada, artinya halaman tidak dimuat ulang |
| 2 | Buka detail Gili Trawangan dari daftar, lalu buka `/wisata/999` | Detail sesuai data yang diklik; id yang tidak ada menampilkan pesan dan tautan kembali | Berhasil. Kartu Gili Trawangan membuka `/wisata/2` dengan data Gili Trawangan. `/wisata/999` (dan `/wisata/abc`) menampilkan "Destinasi tidak ditemukan", dan tautannya kembali ke `/wisata` |
| 3 | Buka `/asal-asalan` | Halaman 404 tampil | Berhasil. Halaman 404 tampil dengan alamat `/asal-asalan` |
| - | `npm run build` | Build berhasil | Berhasil (kode keluar 0), menghasilkan `dist/` |

Selama pengujian tidak ada error atau warning di console browser. Pengecekan tanpa muat ulang juga bisa dilakukan sendiri: buka DevTools, pilih tab Network, filter **Doc**, lalu klik menu. Tidak ada permintaan dokumen baru.

**1. Beranda**: sambutan, tautan ke daftar, dan menu Beranda dalam keadaan aktif.
![Beranda](screenshot/01-beranda.png)

**2. Daftar Wisata**: 8 kartu hasil `v-for`, masing-masing dengan tautan "Lihat detail". Menu Daftar Wisata aktif.
![Daftar Wisata](screenshot/02-daftar-wisata.png)

**3. Detail Wisata**: hasil klik kartu Gili Trawangan (`/wisata/2`), semua field tampil dan menu Daftar Wisata tetap aktif.
![Detail Wisata](screenshot/03-detail-wisata.png)

**4. Tentang**: nama, NIM, serta jumlah destinasi (8) dan kategori (7) yang dihitung dari array.
![Tentang](screenshot/04-tentang.png)

**5. Detail dengan id yang tidak ada**: `/wisata/999` menampilkan pesan tidak ditemukan dan tautan kembali ke daftar.
![Detail tidak ditemukan](screenshot/05-detail-tidak-ditemukan.png)

**6. Halaman 404**: `/asal-asalan` ditangkap oleh rute `/:pathMatch(.*)*`.
![404](screenshot/06-404.png)

**7. `npm run build`**: build berhasil dan menghasilkan file di `dist/`. Gambar ini adalah output asli perintah tersebut yang ditampilkan ulang sebagai gambar.
![npm run build](screenshot/07-npm-run-build.png)

## Deklarasi Penggunaan AI

| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
|--------|---------|-------------------|------------------------------|
| Sebagian kode (`src/`, router, setup project) | Claude (Claude Code) | Membantu membuat project, rute, menu, kelima halaman, dan tampilan | Mencoba setiap menu, detail, `/wisata/999`, dan `/asal-asalan` di browser |
| `README.md` | Claude (Claude Code) | Menyusun draf dokumentasi | Membaca ulang dan mencocokkan dengan hasil pengujian |

Contoh prompt: "Bantu saya untuk memperbaiki error pada route yang telah saya buat"

## Kesimpulan & Kendala

**1. Apa bedanya RouterLink dengan `<a href>` biasa?**
`RouterLink` memang menghasilkan elemen `<a>`, tetapi klik pada tautan itu ditangani oleh Vue Router. Router mengganti URL lewat History API tanpa meminta halaman baru ke server, lalu hanya komponen di dalam `<RouterView />` yang ditukar. Aplikasi tidak dimuat ulang, jadi perpindahan lebih cepat dan state JavaScript tetap ada. `RouterLink` juga otomatis memberi kelas `router-link-active` pada tautan yang aktif dan bisa menerima rute bernama beserta parameternya, misalnya `{ name: 'detail-wisata', params: { id: 2 } }`. Sebaliknya, `<a href>` biasa membuat browser meminta dokumen baru ke server, sehingga seluruh aplikasi dimuat dan dipasang ulang dari awal. Pada pengujian, selama berpindah lewat menu, dokumen HTML hanya diminta satu kali.

**2. Mengapa `route.params.id` perlu diubah menjadi angka sebelum dibandingkan dengan id di data?**
Parameter rute diambil dari URL, dan URL selalu berupa teks. Jadi pada `/wisata/2`, nilai `route.params.id` adalah `"2"` (string), sedangkan `id` di data adalah `2` (number). Operator `===` membandingkan nilai sekaligus tipenya, sehingga `"2" === 2` bernilai `false`. Tanpa konversi, `find()` selalu menghasilkan `undefined` dan setiap detail akan tampil sebagai "tidak ditemukan". Karena itu id diubah dulu dengan `Number(route.params.id)`. Id yang bukan angka seperti `abc` menjadi `NaN`, tidak cocok dengan data mana pun, dan tetap ditangani dengan pesan tidak ditemukan. Pencarian juga dibungkus `computed`, sehingga datanya ikut berubah bila parameter di URL berubah saat komponen yang sama masih tampil.

**Kendala dan solusi:**

| Kendala | Solusi |
|---------|--------|
| Folder repository sudah berisi `README.md` dan `.gitignore`, sehingga `create-vite` tidak bisa langsung membuat project di folder itu tanpa menimpa isinya | Project kosong dibuat dengan `npm create vite@latest -- --template vue`, lalu file-nya dipindahkan ke akar repository. Isi `.gitignore` bawaan Vite digabung ke `.gitignore` yang sudah ada, dan `README.md` ditulis ulang |
| Menu Daftar Wisata tidak menyala saat berada di `/wisata/2`, karena `router-link-active` hanya diberikan untuk rute yang sama atau rute bersarang, sedangkan `/wisata/:id` adalah rute tersendiri | Di `App.vue` ditambahkan `:class="{ 'router-link-active': route.name === 'detail-wisata' }"` pada tautan Daftar Wisata |
| Halaman detail selalu "tidak ditemukan" bila id dari URL dibandingkan langsung dengan `===` | Id diubah dulu dengan `Number(route.params.id)` (lihat jawaban nomor 2) |
| Screenshot biasa tidak bisa memperlihatkan bahwa halaman tidak dimuat ulang | Skrip uji menghitung permintaan dokumen HTML dan memasang variabel penanda di `window` sebelum berpindah. Hasilnya, permintaan dokumen tetap 1 dan penanda tidak hilang |
| `npm install vue-router` memasang Vue Router 5, sedangkan materi memakai Vue Router 4 | Fungsi yang dipakai (`createRouter`, `createWebHistory`, `RouterLink`, `useRoute`, `useRouter`) tetap sama, dan aplikasi berjalan serta lulus semua skenario uji tanpa penyesuaian khusus |
