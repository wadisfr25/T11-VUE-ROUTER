<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <header class="header">
    <div class="container header-isi">
      <RouterLink to="/" class="logo">Jelajah NTB</RouterLink>

      <nav class="menu">
        <RouterLink to="/">Beranda</RouterLink>
        <!-- Rute detail (/wisata/:id) terpisah dari /wisata, jadi kelas aktif
             ditambahkan sendiri agar menu Daftar tetap menyala di halaman detail -->
        <RouterLink
          to="/wisata"
          :class="{ 'router-link-active': route.name === 'detail-wisata' }"
        >
          Daftar Wisata
        </RouterLink>
        <RouterLink to="/tentang">Tentang</RouterLink>
      </nav>
    </div>
  </header>

  <main class="container konten">
    <RouterView />
  </main>

  <footer class="footer">
    <div class="container">Wadis Freandly &middot; F1D02310094 &middot; Tugas 11 Vue Router</div>
  </footer>
</template>

<style scoped>
.header {
  background: var(--putih);
  border-bottom: 1px solid var(--garis);
  position: sticky;
  top: 0;
  z-index: 10;
}

.header-isi {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 0.9rem;
}

.logo {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--utama);
}

.menu {
  display: flex;
  gap: 0.35rem;
}

.menu a {
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  color: var(--teks-redup);
  font-weight: 500;
}

.menu a:hover {
  background: var(--utama-muda);
  color: var(--utama);
}

/* Tautan halaman yang sedang aktif */
.menu a.router-link-active {
  background: var(--utama);
  color: var(--putih);
}

.konten {
  flex: 1;
  padding-block: 2rem 3rem;
}

.footer {
  border-top: 1px solid var(--garis);
  background: var(--putih);
  color: var(--teks-redup);
  font-size: 0.9rem;
  padding-block: 1rem;
  text-align: center;
}

@media (max-width: 560px) {
  .header-isi {
    flex-direction: column;
  }
}
</style>
