<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="panel tidak-ada">
    <p class="kode">404</p>
    <h1>Halaman tidak ditemukan</h1>
    <p>
      Alamat <code>{{ route.fullPath }}</code> tidak ada di aplikasi ini.
    </p>
    <RouterLink to="/" class="tombol">Kembali ke Beranda</RouterLink>
  </section>
</template>

<style scoped>
.tidak-ada {
  text-align: center;
  padding-block: 3rem;
}

.kode {
  margin: 0;
  font-size: 4rem;
  font-weight: 800;
  line-height: 1;
  color: var(--utama);
}

code {
  background: var(--latar);
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
}
</style>
