<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="sambutan panel">
    <p class="kecil">Selamat datang di</p>
    <h1>Jelajah NTB</h1>
    <p>
      Kumpulan destinasi wisata di Nusa Tenggara Barat: dari puncak Gunung Rinjani,
      pantai-pantai di selatan Lombok, sampai desa adat Suku Sasak. Pilih satu destinasi
      untuk melihat lokasi, kategori, dan aktivitas yang bisa dilakukan di sana.
    </p>
    <div class="aksi">
      <RouterLink to="/wisata" class="tombol">Lihat Daftar Wisata</RouterLink>
      <RouterLink to="/tentang" class="tombol tombol-garis">Tentang Aplikasi</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.sambutan {
  padding: 3rem 2rem;
  text-align: center;
  background: linear-gradient(135deg, #ecfdf5, #f0f9ff);
}

.kecil {
  margin: 0 auto;
  color: var(--teks-redup);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 0.85rem;
}

h1 {
  font-size: 2.5rem;
  color: var(--utama-tua);
}

p {
  max-width: 620px;
  margin-inline: auto;
}

.aksi {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}
</style>
