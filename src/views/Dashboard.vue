<template>
  <div
    class="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]
           px-6 py-8 text-white"
  >
    <!-- PAGE HEADER -->
    <div class="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-3xl font-extrabold">Dashboard</h1>
        <p class="text-sm text-white/60">
          Ringkasan data toko hari ini
        </p>
      </div>

      <div
        class="mt-4 sm:mt-0 rounded-xl bg-white/10 px-4 py-2 text-sm text-white/80
               backdrop-blur-md border border-white/10"
      >
        {{ new Date().toLocaleDateString("id-ID", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        }) }}
      </div>
    </div>

    <!-- STATS -->
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <!-- PRODUCTS -->
      <div class="stat-card">
        <div class="stat-icon bg-indigo-500/20 text-indigo-400">
          📦
        </div>
        <div>
          <p class="stat-label">Total Produk</p>
          <p class="stat-value">{{ stats.products }}</p>
        </div>
      </div>

      <!-- CATEGORIES -->
      <div class="stat-card">
        <div class="stat-icon bg-purple-500/20 text-purple-400">
          🗂️
        </div>
        <div>
          <p class="stat-label">Kategori</p>
          <p class="stat-value">{{ stats.categories }}</p>
        </div>
      </div>

      <!-- STOCK -->
      <div class="stat-card">
        <div class="stat-icon bg-emerald-500/20 text-emerald-400">
          📊
        </div>
        <div>
          <p class="stat-label">Total Stok</p>
          <p class="stat-value">{{ stats.stock }}</p>
        </div>
      </div>
    </div>

    <!-- PLACEHOLDER SECTION -->
    <div
      class="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8
             backdrop-blur-xl text-white/60"
    >
      <p class="text-sm">
        🚀 Area ini siap kamu isi dengan:
        <br />• Grafik penjualan  
        <br />• Transaksi terbaru  
        <br />• Notifikasi stok menipis
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import axios from "../api/axios"

const stats = ref({
  products: 0,
  categories: 0,
  stock: 0,
})

onMounted(async () => {
  const products = (await axios.get("/products")).data.data
  const categories = (await axios.get("/categories")).data.data

  stats.value = {
    products: products.length,
    categories: categories.length,
    stock: products.reduce((total, item) => total + item.stock, 0),
  }
})
</script>

<style scoped>
.stat-card {
  @apply flex items-center gap-5 rounded-2xl border border-white/10
         bg-white/5 p-6 backdrop-blur-xl
         transition-all duration-300
         hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30;
}

.stat-icon {
  @apply flex h-14 w-14 items-center justify-center rounded-xl
         text-2xl font-semibold;
}

.stat-label {
  @apply text-sm text-white/60;
}

.stat-value {
  @apply text-3xl font-extrabold text-white;
}
</style>
