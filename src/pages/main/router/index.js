import { createMemoryHistory, createRouter } from 'vue-router'

import frontpageView from '@/components/spaceStation13/frontpage/frontpage.vue'
import joinView from '@/components/spaceStation13/join/join.vue'
import aboutView from '@/components/spaceStation13/about/about.vue'

const routes =  [
    {
      path: '/',
      name: 'frontpage',
      component: frontpageView,
      meta: { title: '十三号空间站中文站-太空背景下的多人角色扮演游戏-spacestation13CN-主页' }
    },
    {
      path: '/about',
      name: 'about',
      component: aboutView,
      meta: { title: '十三号空间站中文站-太空背景下的多人角色扮演游戏-spacestation13CN-关于此页面' },
    },
    {
      path: '/join',
      name: 'join',
      component: joinView,
      meta: { title: '十三号空间站中文站-太空背景下的多人角色扮演游戏-spacestation13CN-加入游戏' },
    }
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router;