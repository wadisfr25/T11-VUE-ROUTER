import { createRouter, createWebHistory } from 'vue-router'
import BerandaView from '../views/BerandaView.vue'
import WisataView from '../views/WisataView.vue'
import DetailWisataView from '../views/DetailWisataView.vue'
import TentangView from '../views/TentangView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const routes = [
  { path: '/', name: 'beranda', component: BerandaView },
  { path: '/wisata', name: 'wisata', component: WisataView },
  { path: '/wisata/:id', name: 'detail-wisata', component: DetailWisataView },
  { path: '/tentang', name: 'tentang', component: TentangView },
  // Harus paling akhir: menangkap semua alamat yang tidak cocok dengan rute di atas
  { path: '/:pathMatch(.*)*', name: 'tidak-ditemukan', component: NotFoundView },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Setiap pindah halaman, gulir kembali ke atas
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
