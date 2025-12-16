<template>
  <div class="text-white space-y-6">
    <!-- HEADER -->
    <div class="flex justify-between items-center">
      <div>
        <h2 class="text-2xl font-extrabold">Products</h2>
        <p class="text-sm text-white/60">Kelola produk toko</p>
      </div>

      <button @click="openAdd" class="btn-primary">
        + Add Product
      </button>
    </div>

    <!-- TABLE -->
    <div
      class="rounded-2xl border border-white/10 bg-white/5
             backdrop-blur-xl overflow-hidden"
    >
      <table class="w-full text-sm">
        <thead class="bg-white/5 text-white/70">
          <tr>
            <th class="px-4 py-3 text-left">Image</th>
            <th class="px-4 py-3 text-left">Name</th>
            <th class="px-4 py-3 text-left">Category</th>
            <th class="px-4 py-3 text-left">Price</th>
            <th class="px-4 py-3 text-left">Stock</th>
            <th class="px-4 py-3 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="p in paginated"
            :key="p.ID"
            class="border-t border-white/10 hover:bg-white/5 transition"
          >
            <td class="px-4 py-3">
              <img
                :src="imageUrl(p.image)"
                class="w-12 h-12 rounded-lg object-cover border border-white/10"
              />
            </td>

            <td class="px-4 py-3 font-medium">{{ p.name }}</td>
            <td class="px-4 py-3 text-white/70">
              {{ p.Category?.name || "-" }}
            </td>
            <td class="px-4 py-3">
              Rp {{ formatPrice(p.price) }}
            </td>
            <td class="px-4 py-3">
              <span
                :class="p.stock <= 5 ? 'text-red-400' : 'text-emerald-400'"
              >
                {{ p.stock }}
              </span>
            </td>

            <td class="px-4 py-3 text-center space-x-3">
              <button
                @click="openEdit(p)"
                class="text-indigo-400 hover:text-indigo-300"
              >
                Edit
              </button>
              <button
                @click="askDelete(p)"
                class="text-red-400 hover:text-red-300"
              >
                Delete
              </button>
            </td>
          </tr>

          <tr v-if="paginated.length === 0">
            <td colspan="6" class="py-10 text-center text-white/50">
              No products
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- PAGINATION -->
    <div class="flex justify-between items-center text-sm">
      <p class="text-white/60">
        Showing {{ startItem }}–{{ endItem }} of {{ products.length }}
      </p>

      <div class="flex items-center gap-1">
        <button @click="page--" :disabled="page === 1" class="page-btn">‹</button>

        <button
          v-for="p in visiblePages"
          :key="p"
          @click="page = p"
          class="page-btn"
          :class="page === p ? 'active' : ''"
        >
          {{ p }}
        </button>

        <button
          @click="page++"
          :disabled="page === totalPage"
          class="page-btn"
        >
          ›
        </button>
      </div>
    </div>

    <!-- ADD / EDIT MODAL -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm
             flex items-center justify-center z-50"
    >
      <div class="bg-[#1b1b3a] w-full max-w-xl rounded-2xl p-6">
        <h3 class="text-lg font-bold mb-6">
          {{ isEdit ? "Edit Product" : "Add Product" }}
        </h3>

        <form @submit.prevent="submit" class="space-y-5">
          <div>
            <label class="label">Product Name</label>
            <input v-model="form.name" class="input" />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="label">Price</label>
              <input type="number" v-model.number="form.price" class="input" />
            </div>
            <div>
              <label class="label">Stock</label>
              <input type="number" v-model.number="form.stock" class="input" />
            </div>
          </div>

          <div>
            <label class="label">Category</label>
            <select v-model="form.category_id" class="input">
              <option value="">Select category</option>
              <option v-for="c in categories" :key="c.ID" :value="c.ID">
                {{ c.name }}
              </option>
            </select>
          </div>

          <div>
            <label class="label">Product Image</label>
            <input type="file" @change="onFileChange" />
            <img
              v-if="preview"
              :src="preview"
              class="mt-3 w-28 h-28 object-cover rounded-xl border border-white/10"
            />
          </div>

          <div class="flex justify-end gap-3 pt-4">
            <button
              type="button"
              @click="closeModal"
              class="text-white/60 hover:text-white"
            >
              Cancel
            </button>
            <button class="btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>

    <!-- DELETE CONFIRM (INLINE) -->
    <div
      v-if="showConfirm"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm
             flex items-center justify-center z-50"
    >
      <div class="bg-[#1b1b3a] w-full max-w-sm rounded-2xl p-6">
        <h3 class="text-lg font-bold mb-2">Delete Product</h3>
        <p class="text-sm text-white/60 mb-6">
          Product yang dihapus tidak bisa dikembalikan. Lanjutkan?
        </p>

        <div class="flex justify-end gap-3">
          <button
            @click="showConfirm = false"
            class="text-white/60 hover:text-white"
          >
            Cancel
          </button>
          <button
            @click="confirmDelete"
            class="px-4 py-2 rounded-xl bg-red-600 text-white
                   hover:bg-red-700 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import axios from "../api/axios"

const products = ref([])
const categories = ref([])

/* pagination */
const page = ref(1)
const limit = 8

const totalPage = computed(() =>
  Math.ceil(products.value.length / limit)
)

const paginated = computed(() =>
  products.value.slice((page.value - 1) * limit, page.value * limit)
)

const visiblePages = computed(() => {
  const delta = 2
  const pages = []
  for (
    let i = Math.max(1, page.value - delta);
    i <= Math.min(totalPage.value, page.value + delta);
    i++
  ) pages.push(i)
  return pages
})

const startItem = computed(() =>
  products.value.length === 0 ? 0 : (page.value - 1) * limit + 1
)

const endItem = computed(() =>
  Math.min(page.value * limit, products.value.length)
)

/* modal */
const showModal = ref(false)
const isEdit = ref(false)
const editId = ref(null)

/* delete confirm */
const showConfirm = ref(false)
const deleteId = ref(null)

const file = ref(null)
const preview = ref(null)

const form = ref({
  name: "",
  price: 0,
  stock: 0,
  category_id: "",
})

const fetchProducts = async () => {
  products.value = (await axios.get("/products")).data.data
}

const fetchCategories = async () => {
  categories.value = (await axios.get("/categories")).data.data
}

const openAdd = () => {
  resetForm()
  isEdit.value = false
  showModal.value = true
}

const openEdit = (p) => {
  isEdit.value = true
  editId.value = p.ID
  form.value = {
    name: p.name,
    price: p.price,
    stock: p.stock,
    category_id: p.category_id,
  }
  preview.value = imageUrl(p.image)
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  resetForm()
}

const resetForm = () => {
  form.value = { name: "", price: 0, stock: 0, category_id: "" }
  file.value = null
  preview.value = null
  editId.value = null
}

const onFileChange = (e) => {
  file.value = e.target.files[0]
  preview.value = URL.createObjectURL(file.value)
}

const submit = async () => {
  const data = new FormData()
  Object.entries(form.value).forEach(([k, v]) => data.append(k, v))
  if (file.value) data.append("image", file.value)

  if (isEdit.value)
    await axios.put(`/products/${editId.value}`, data)
  else
    await axios.post("/products", data)

  closeModal()
  fetchProducts()
}

const askDelete = (p) => {
  deleteId.value = p.ID
  showConfirm.value = true
}

const confirmDelete = async () => {
  await axios.delete(`/products/${deleteId.value}`)
  showConfirm.value = false
  fetchProducts()
}

const formatPrice = (v) => new Intl.NumberFormat("id-ID").format(v)

const imageUrl = (img) => {
  if (!img) return ""
  if (img.startsWith("/uploads")) return `http://localhost:8081${img}`
  return `http://localhost:8081/uploads/${img}`
}

onMounted(() => {
  fetchProducts()
  fetchCategories()
})
</script>

<style scoped>
.label {
  @apply block mb-1 text-sm text-white/60;
}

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

.page-btn {
  @apply min-w-[32px] h-8 px-2 rounded-lg
         bg-white/5 text-white/70
         hover:bg-white/10 transition
         disabled:opacity-40 disabled:cursor-not-allowed;
}

.page-btn.active {
  @apply bg-indigo-500 text-white;
}
</style>
