<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  wisata: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="kartu">
    <span class="badge">{{ wisata.kategori }}</span>
    <h2>{{ wisata.nama }}</h2>
    <p class="lokasi">{{ wisata.lokasi }}</p>
    <p class="aktivitas">{{ wisata.aktivitas }}</p>
    <RouterLink :to="{ name: 'detail-wisata', params: { id: wisata.id } }" class="tautan">
      Lihat detail &rarr;
    </RouterLink>
  </article>
</template>

<style scoped>
.kartu {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  padding: 1.25rem;
  background: var(--putih);
  border: 1px solid var(--garis);
  border-radius: 12px;
  transition: box-shadow 0.15s, transform 0.15s;
}

.kartu:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgb(0 0 0 / 0.06);
}

h2 {
  font-size: 1.15rem;
  margin: 0.35rem 0 0;
}

.lokasi {
  margin: 0;
  color: var(--teks-redup);
  font-size: 0.9rem;
}

.aktivitas {
  margin: 0.25rem 0 0.75rem;
  font-size: 0.95rem;
  flex: 1;
}

.tautan {
  font-weight: 600;
}
</style>
