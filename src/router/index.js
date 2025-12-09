import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/login/LoginPage.vue')
    },
    {
      path: '/',
      component: () => import('@/views/layout/LayoutPage.vue'),
      redirect: '/layout/home',
      children: [
        {
          path: '/layout/home',

          component: () => import('@/views/home/HomePage.vue')
        },
        {
          path: '/layout/user',

          component: () => import('@/views/user/UserPage.vue')
        },
        {
          path: '/layout/community',

          component: () => import('@/views/community/CommunityPage.vue')
        },
        {
          path: '/layout/myMessage',

          component: () => import('@/views/message/MessagePage.vue')
        },
        {
          path: '/layout/publish',

          component: () => import('@/views/publish/PublishPage.vue')
        }
      ]
    }
  ]
})

export default router
