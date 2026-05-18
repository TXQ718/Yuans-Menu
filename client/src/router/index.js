import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'browse',
    component: () => import('@/views/RecipeBrowser.vue'),
    meta: { title: '食谱浏览', transition: 'page-fade' }
  },
  {
    path: '/recipe/:id',
    name: 'recipe-detail',
    component: () => import('@/views/RecipeDetail.vue'),
    meta: { title: '食谱详情', transition: 'page-slide' }
  },
  {
    path: '/my-orders',
    name: 'my-orders',
    component: () => import('@/views/MyOrders.vue'),
    meta: { title: '我的订单', transition: 'page-fade' }
  },
  {
    path: '/manage',
    name: 'manage-recipes',
    component: () => import('@/views/ManageRecipes.vue'),
    meta: { title: '管理食谱', transition: 'page-slide' }
  },
  {
    path: '/orders/manage',
    name: 'order-management',
    component: () => import('@/views/OrderManagement.vue'),
    meta: { title: '订单管理', transition: 'page-slide' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
