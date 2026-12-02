<script setup>
import KartuWisata from '../components/KartuWisata.vue'
import { wisataAwal } from '../data/wisata'
</script>

<template>
  <section>
    <h1>Daftar Destinasi Wisata</h1>
    <p class="keterangan">
      Ada {{ wisataAwal.length }} destinasi. Klik "Lihat detail" untuk membuka informasi lengkapnya.
    </p>

    <div class="grid">
      <!-- :key memakai id yang unik supaya Vue bisa melacak setiap kartu -->
      <KartuWisata v-for="wisata in wisataAwal" :key="wisata.id" :wisata="wisata" />
    </div>
  </section>
</template>

<style scoped>
.keterangan {
  color: var(--teks-redup);
  margin-top: 0;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}
</style>
