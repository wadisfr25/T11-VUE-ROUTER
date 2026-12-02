<script setup>
import { wisataAwal } from '../data/wisata'

// Dihitung dari array data, bukan ditulis manual
const jumlahWisata = wisataAwal.length
const jumlahKategori = new Set(wisataAwal.map((item) => item.kategori)).size
</script>

<template>
  <section class="panel">
    <h1>Tentang Aplikasi</h1>
    <p>
      Jelajah NTB adalah aplikasi Vue 3 dengan Vue Router untuk Tugas 11 Front End Dasar.
      Data destinasi disimpan sebagai array di <code>src/data/wisata.js</code>.
    </p>

    <table class="identitas">
      <tbody>
        <tr>
          <th>Nama</th>
          <td>Wadis Freandly</td>
        </tr>
        <tr>
          <th>NIM</th>
          <td>F1D02310094</td>
        </tr>
        <tr>
          <th>Tema data</th>
          <td>Destinasi wisata Nusa Tenggara Barat</td>
        </tr>
      </tbody>
    </table>

    <div class="statistik">
      <div class="angka">
        <strong>{{ jumlahWisata }}</strong>
        <span>destinasi wisata</span>
      </div>
      <div class="angka">
        <strong>{{ jumlahKategori }}</strong>
        <span>kategori</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.identitas {
  border-collapse: collapse;
  margin-top: 1rem;
}

.identitas th,
.identitas td {
  text-align: left;
  padding: 0.5rem 1.5rem 0.5rem 0;
  border-bottom: 1px solid var(--garis);
}

.identitas th {
  color: var(--teks-redup);
  font-weight: 600;
}

.statistik {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.75rem;
}

.angka {
  min-width: 170px;
  padding: 1rem 1.25rem;
  border-radius: 12px;
  background: var(--utama-muda);
  color: var(--utama-tua);
}

.angka strong {
  display: block;
  font-size: 2.25rem;
  line-height: 1.1;
}

code {
  background: var(--latar);
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
}
</style>
