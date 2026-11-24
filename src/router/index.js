import { createRouter, createWebHistory } from 'vue-router'
import Catalog from '../views/Catalog.vue'
import ProductDetail from '../views/ProductDetail.vue'
import Cart from '../views/Cart.vue'
import Profile from '../views/Profile.vue'
import Pharmacies from '../views/Pharmacies.vue'
import Admin from '../views/Admin.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Catalog },
    { path: '/product/:id', component: ProductDetail },
    { path: '/cart', component: Cart },
    { path: '/profile', component: Profile },
    { path: '/pharmacies', component: Pharmacies },
    { path: '/admin', component: Admin },
  ]
})

export default router