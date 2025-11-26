import { createRouter, createWebHashHistory } from 'vue-router'

const Login = () => import('../pages/Login.vue')
const Signup = () => import('../pages/Signup.vue')
const Products = () => import('../pages/Products.vue')
const ProductDetail = () => import('../pages/ProductDetail.vue')
const ProductNew = () => import('../pages/ProductNew.vue')
const ProductEdit = () => import('../pages/ProductEdit.vue')
const Favorites = () => import('../pages/Favorites.vue')

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/products' },
    { path: '/login', name: 'login', component: Login },
    { path: '/signup', name: 'signup', component: Signup },
    { path: '/products', name: 'products', component: Products },
    { path: '/products/new', name: 'product-new', component: ProductNew },
    { path: '/products/:id', name: 'product-detail', component: ProductDetail, props: true },
    { path: '/products/:id/edit', name: 'product-edit', component: ProductEdit, props: true },
    { path: '/favorites', name: 'favorites', component: Favorites },
  ],
})

export default router