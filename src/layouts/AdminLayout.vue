<template>
  <div
    class="min-h-screen flex bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]"
  >
    <!-- SIDEBAR -->
    <aside
      class="w-64 flex flex-col border-r border-white/10
             bg-white/5 backdrop-blur-xl text-white"
    >
      <!-- BRAND -->
      <div
        class="h-16 flex items-center justify-center text-xl font-extrabold
               tracking-wide border-b border-white/10"
      >
        MyTokoKu
      </div>

      <!-- MENU -->
      <nav class="flex-1 px-3 py-4 space-y-1">
        <RouterLink to="/" class="menu" active-class="menu-active">
          <span class="menu-icon">🏠</span>
          Dashboard
        </RouterLink>

        <RouterLink to="/products" class="menu" active-class="menu-active">
          <span class="menu-icon">📦</span>
          Products
        </RouterLink>

        <RouterLink to="/categories" class="menu" active-class="menu-active">
          <span class="menu-icon">🗂️</span>
          Categories
        </RouterLink>
      </nav>

      <!-- FOOTER -->
      <div class="px-4 py-4 text-xs text-white/40 border-t border-white/10">
        © 2025 MyTokoKu
      </div>
    </aside>

    <!-- MAIN -->
    <div class="flex-1 flex flex-col">
      <!-- HEADER -->
      <header
        class="h-16 flex items-center justify-between px-6
               bg-white/5 backdrop-blur-xl border-b border-white/10"
      >
        <h1 class="text-lg font-semibold text-white">
          {{ route.meta.title || "Admin" }}
        </h1>

        <button
          @click="logout"
          class="flex items-center gap-2 rounded-xl px-4 py-2 text-sm
                 text-red-400 hover:bg-red-500/10 transition"
        >
          ⎋ Logout
        </button>
      </header>

      <!-- CONTENT -->
      <main class="flex-1 p-6">
        <RouterView />
      </main>
    </div>

    <!-- GLOBAL TOAST -->
    <Toast />
  </div>
</template>

<script setup>
import { useRouter, useRoute } from "vue-router"
import Toast from "../components/Toast.vue"

const router = useRouter()
const route = useRoute()

const logout = () => {
  localStorage.removeItem("token")
  router.push("/login")
}
</script>

<style scoped>
.menu {
  @apply flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium
         text-white/70 transition-all
         hover:bg-white/10 hover:text-white;
}

.menu-active {
  @apply bg-white/20 text-white shadow-lg shadow-black/30;
}

.menu-icon {
  @apply text-base;
}
</style>
