<template>
  <aside
    class="w-64 min-h-screen flex flex-col
           bg-gradient-to-b from-indigo-700 to-indigo-800
           text-white shadow-xl"
  >
    <!-- BRAND -->
    <div
      class="h-16 flex items-center justify-center
             text-xl font-bold tracking-wide"
    >
      MyTokoKu
    </div>

    <!-- MENU -->
    <nav class="flex-1 px-3 py-4 space-y-1">
      <RouterLink
        to="/"
        class="menu"
        active-class="menu-active"
      >
        <span class="menu-icon">🏠</span>
        Dashboard
      </RouterLink>

      <RouterLink
        to="/products"
        class="menu"
        active-class="menu-active"
      >
        <span class="menu-icon">📦</span>
        Products
      </RouterLink>

      <RouterLink
        to="/categories"
        class="menu"
        active-class="menu-active"
      >
        <span class="menu-icon">🗂️</span>
        Categories
      </RouterLink>
    </nav>

    <!-- FOOTER -->
    <div class="px-4 py-4 text-xs text-indigo-200">
      © 2025 MyTokoKu
    </div>
  </aside>
</template>

<style scoped>
.menu {
  @apply flex items-center gap-3 rounded-xl px-4 py-2.5
         text-sm font-medium text-indigo-100
         transition hover:bg-white/10 hover:text-white;
}

.menu-active {
  @apply bg-white text-indigo-700 shadow-sm;
}

.menu-icon {
  @apply text-base;
}
</style>
