<template>
  <div
    class="min-h-screen w-full bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]
           flex items-center justify-center px-4 py-10"
  >
    <div
      class="relative w-full max-w-5xl grid grid-cols-1 md:grid-cols-2
             rounded-3xl overflow-hidden shadow-2xl border border-white/10
             bg-white/5 backdrop-blur-xl"
    >
      <!-- LEFT INFO -->
      <div
        class="hidden md:flex flex-col justify-between p-10
               bg-gradient-to-br from-orange-500/20 via-red-500/10 to-purple-600/20"
      >
        <div>
          <div class="flex items-center gap-3 mb-6">
            <div
              class="h-12 w-12 rounded-xl bg-orange-500/20 flex items-center justify-center
                     text-orange-400 font-bold text-lg"
            >
              POS
            </div>
            <div>
              <h2 class="text-white text-xl font-bold">POS System</h2>
              <p class="text-xs text-white/60">Point of Sale Management</p>
            </div>
          </div>

          <ul class="space-y-4 text-sm text-white/80">
            <li class="flex gap-2">
              ✅ Manajemen Penjualan Real-time
            </li>
            <li class="flex gap-2">
              📊 Dashboard Analitik Penjualan
            </li>
            <li class="flex gap-2">
              📦 Kelola Inventori Produk
            </li>
            <li class="flex gap-2">
              💰 Laporan Keuangan Terintegrasi
            </li>
          </ul>
        </div>

        <p class="text-xs text-white/40">
          Sistem POS modern untuk membantu operasional bisnis lebih efisien.
        </p>
      </div>

      <!-- RIGHT FORM -->
      <div class="p-8 sm:p-10">
        <div class="mb-8">
          <h1 class="text-3xl font-extrabold text-white">
            Masuk Sistem
          </h1>
          <p class="text-sm text-gray-400 mt-1">
            Silakan login untuk melanjutkan
          </p>
        </div>

        <!-- ERROR -->
        <div
          v-if="error"
          class="mb-6 rounded-xl border border-red-500/40 bg-red-500/10
                 px-4 py-3 text-sm text-red-300"
        >
          {{ error }}
        </div>

        <form @submit.prevent="login" class="space-y-5">
          <!-- EMAIL -->
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-300">
              Email
            </label>
            <input
              v-model="email"
              type="email"
              placeholder="admin@email.com"
              required
              class="w-full rounded-xl bg-white/5 border border-white/10
                     py-3 px-4 text-sm text-white placeholder-gray-400
                     focus:border-orange-400 focus:ring-2 focus:ring-orange-400/40
                     outline-none transition"
            />
          </div>

          <!-- PASSWORD -->
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              v-model="password"
              type="password"
              placeholder="••••••••"
              required
              class="w-full rounded-xl bg-white/5 border border-white/10
                     py-3 px-4 text-sm text-white placeholder-gray-400
                     focus:border-orange-400 focus:ring-2 focus:ring-orange-400/40
                     outline-none transition"
            />
          </div>

          <!-- BUTTON -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500
                   py-3 font-semibold text-white
                   shadow-lg shadow-orange-500/30
                   hover:from-orange-600 hover:to-red-600
                   transition-all duration-300
                   disabled:opacity-50"
          >
            <span v-if="!loading">Masuk</span>
            <span v-else>Memproses...</span>
          </button>
        </form>

        <p class="mt-8 text-center text-xs text-gray-400">
          © 2025 MyTokoKu
        </p>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
// Sesuaikan path import axios Anda
import axios from "../api/axios" 

const router = useRouter()

const email = ref("")
const password = ref("")
const error = ref("")
const loading = ref(false)

const login = async () => {
  // 1. Validasi Sederhana
  if (!email.value || !password.value) {
    error.value = "Email dan password wajib diisi."
    return // Stop eksekusi jika validasi gagal
  }

  error.value = "" // Reset error sebelum mencoba login
  loading.value = true

  try {
    const res = await axios.post("/login", {
      email: email.value,
      password: password.value,
    })

    // 2. Gunakan nullish coalescing (??) untuk fallback data yang lebih aman (opsional)
    const token = res.data?.token
    if (token) {
      localStorage.setItem("token", token)
      router.push("/")
    } else {
      throw new Error("Token tidak ditemukan di respons server.")
    }
    
  } catch (err) {
    // 3. Penanganan error yang lebih spesifik
    if (err.response && err.response.status === 401) {
      error.value = "Email atau password salah. Coba lagi."
    } else {
      // Catch all other errors (server down, network issues, etc.)
      error.value = "Terjadi kesalahan koneksi atau server. Silakan coba sebentar lagi."
      console.error("Login Error:", err)
    }
  } finally {
    loading.value = false
  }
}
</script>