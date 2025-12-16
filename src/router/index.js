import { createRouter, createWebHistory } from "vue-router"
import Login from "../views/Login.vue"
import AdminLayout from "../layouts/AdminLayout.vue"
import Dashboard from "../views/Dashboard.vue"
import Products from "../views/Products.vue"
import Categories from "../views/Categories.vue"

const routes = [
  {
    path: "/login",
    component: Login,
  },
  {
    path: "/",
    component: AdminLayout,
    children: [
      {
        path: "",
        component: Dashboard,
        meta: { title: "Dashboard" },
      },
      {
        path: "products",
        component: Products,
        meta: { title: "Products" },
      },
      {
        path: "categories",
        component: Categories,
        meta: { title: "Categories" },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// auth guard
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token")

  if (to.path !== "/login" && !token) {
    next("/login")
  } else {
    next()
  }
})

export default router
