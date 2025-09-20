/**
 * router/index.js
 *
 * Manual routes configuration
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'

// Import pages
import Index from '@/pages/index.vue'
import Products from '@/pages/users/products.vue'

const routes = [{
        path: '/',
        component: Index,
    },
    {
        path: '/products',
        component: Products,
    },
    {
        path: '/users/products',
        component: Products,
    }
]

const router = createRouter({
    history: createWebHistory(
        import.meta.env.BASE_URL),
    routes,
})

export default router