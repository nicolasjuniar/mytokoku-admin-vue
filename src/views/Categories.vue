<template>
  <div class="text-white space-y-6">
    <!-- HEADER -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h2 class="text-2xl font-extrabold">Categories</h2>
        <p class="text-sm text-white/60">
          Kelola kategori produk toko
        </p>
      </div>

      <button @click="openAdd" class="btn-primary">
        + Add Category
      </button>
    </div>

    <!-- SEARCH -->
    <input
      v-model="search"
      placeholder="Search category..."
      class="input w-full sm:w-64"
    />

    <!-- TABLE -->
    <div
      class="rounded-2xl border border-white/10 bg-white/5
             backdrop-blur-xl overflow-hidden"
    >
      <table class="w-full text-sm">
        <tbody>
          <tr
            v-for="c in paginated"
            :key="c.ID"
            class="border-t border-white/10
                   hover:bg-white/5 transition"
          >
            <td class="px-6 py-4 font-medium">
              {{ c.name }}
            </td>

            <td class="px-6 py-4 text-right space-x-4">
              <button
                @click="openEdit(c)"
                class="text-indigo-400 hover:text-indigo-300 transition"
              >
                Edit
              </button>

              <button
                @click="remove(c.ID)"
                class="text-red-400 hover:text-red-300 transition"
              >
                Delete
              </button>
            </td>
          </tr>

          <tr v-if="paginated.length === 0">
            <td colspan="2" class="px-6 py-10 text-center text-white/50">
              No categories found
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- PAGINATION -->
    <div class="flex justify-end gap-2">
      <button
        v-for="p in totalPage"
        :key="p"
        @click="page = p"
        class="px-3 py-1.5 rounded-lg text-sm transition"
        :class="page === p
          ? 'bg-indigo-500 text-white'
          : 'bg-white/5 text-white/70 hover:bg-white/10'"
      >
        {{ p }}
      </button>
    </div>

    <!-- MODAL -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center
             bg-black/50 backdrop-blur-sm"
    >
      <div
        class="w-full max-w-md rounded-2xl border border-white/10
               bg-[#1b1b3a] p-6 shadow-xl"
      >
        <h3 class="text-lg font-bold mb-4">
          {{ isEdit ? "Edit" : "Add" }} Category
        </h3>

        <form @submit.prevent="submit">
          <input
            v-model="name"
            class="input mb-5"
            placeholder="Category name"
            autofocus
          />

          <div class="flex justify-end gap-3">
            <button
              type="button"
              @click="close"
              class="text-sm text-white/60 hover:text-white"
            >
              Cancel
            </button>

            <button class="btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import axios from "../api/axios"
import { useToast } from "../composables/useToast"

const categories = ref([])
const search = ref("")
const page = ref(1)
const limit = 5

const showModal = ref(false)
const isEdit = ref(false)
const editId = ref(null)
const name = ref("")

const toast = useToast()

const fetch = async () => {
  categories.value = (await axios.get("/categories")).data.data
}

onMounted(fetch)

/* pagination logic (tetap) */
const filtered = computed(() =>
  categories.value.filter((c) =>
    c.name.toLowerCase().includes(search.value.toLowerCase())
  )
)

const totalPage = computed(() =>
  Math.ceil(filtered.value.length / limit)
)

const paginated = computed(() =>
  filtered.value.slice((page.value - 1) * limit, page.value * limit)
)

const openAdd = () => {
  name.value = ""
  isEdit.value = false
  showModal.value = true
}

const openEdit = (c) => {
  name.value = c.name
  editId.value = c.ID
  isEdit.value = true
  showModal.value = true
}

const close = () => (showModal.value = false)

const submit = async () => {
  if (isEdit.value)
    await axios.put(`/categories/${editId.value}`, { name: name.value })
  else
    await axios.post("/categories", { name: name.value })

  toast.open("Category saved")
  close()
  fetch()
}

const remove = async (id) => {
  if (!confirm("Delete category?")) return
  await axios.delete(`/categories/${id}`)
  toast.open("Category deleted")
  fetch()
}
</script>

<style scoped>
.btn-primary {
  @apply rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600
         px-5 py-2.5 text-sm font-semibold text-white
         shadow-lg shadow-indigo-500/30
         hover:from-indigo-600 hover:to-purple-700 transition;
}

.input {
  @apply w-full rounded-xl bg-white/5 border border-white/10
         px-4 py-2.5 text-sm text-white placeholder-white/40
         outline-none transition
         focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/40;
}
</style>
