<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { wisataAwal } from '../data/wisata'

const route = useRoute()
const router = useRouter()

// route.params.id selalu berupa teks (mis. "3"), sedangkan id di data berupa angka (3).
// Karena itu diubah dulu dengan Number() sebelum dibandingkan memakai ===.
// computed membuat data ikut berubah bila parameter id di URL berubah.
const wisata = computed(() => {
  const id = Number(route.params.id)
  return wisataAwal.find((item) => item.id === id)
})

function kembaliKeDaftar() {
  router.push({ name: 'wisata' })
}
</script>

<template>
  <article v-if="wisata" class="panel">
    <button type="button" class="tombol tombol-garis kembali" @click="kembaliKeDaftar">
      &larr; Kembali ke daftar
    </button>

    <span class="badge">{{ wisata.kategori }}</span>
    <h1>{{ wisata.nama }}</h1>

    <table class="rincian">
      <tbody>
        <tr>
          <th>ID</th>
          <td>{{ wisata.id }}</td>
        </tr>
        <tr>
          <th>Nama</th>
          <td>{{ wisata.nama }}</td>
        </tr>
        <tr>
          <th>Lokasi</th>
          <td>{{ wisata.lokasi }}</td>
        </tr>
        <tr>
          <th>Kategori</th>
          <td>{{ wisata.kategori }}</td>
        </tr>
        <tr>
          <th>Aktivitas</th>
          <td>{{ wisata.aktivitas }}</td>
        </tr>
        <tr>
          <th>Deskripsi</th>
          <td>{{ wisata.deskripsi }}</td>
        </tr>
      </tbody>
    </table>
  </article>

  <section v-else class="panel tidak-ada">
    <h1>Destinasi tidak ditemukan</h1>
    <p>
      Tidak ada destinasi wisata dengan id <strong>{{ route.params.id }}</strong>.
    </p>
    <RouterLink to="/wisata" class="tombol">Kembali ke daftar wisata</RouterLink>
  </section>
</template>

<style scoped>
.kembali {
  display: block;
  margin-bottom: 1.25rem;
  padding: 0.4rem 0.9rem;
}

h1 {
  font-size: 2rem;
  margin-top: 0.5rem;
}

.rincian {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.rincian th,
.rincian td {
  text-align: left;
  vertical-align: top;
  padding: 0.65rem 0.75rem;
  border-bottom: 1px solid var(--garis);
}

.rincian th {
  width: 140px;
  color: var(--teks-redup);
  font-weight: 600;
}

.tidak-ada {
  text-align: center;
  padding-block: 3rem;
}

.tidak-ada h1 {
  color: var(--bahaya);
}
</style>
