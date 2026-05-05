import { createMemoryHistory, createRouter } from 'vue-router'

import tutorialView from '@/components/spaceStation13tutorial/tutorial/tutorial.vue'
import spacelawView from '@/components/spaceStation13tutorial/spacelaw/spacelaw.vue'
import rulesView from '@/components/spaceStation13tutorial/rules/rules.vue'
const routes = [
    {
      path: '/',
      name: 'hotkeys',
      component: tutorialView,
      meta: { title: '十三号空间站中文站-基础教程-常用热键' }
    },
    {
      path: '/spacelaw',
      name: 'spacelaw',
      component: spacelawView,
      meta: { title: '十三号空间站中文站-基础教程-太空法介绍' }
    },
    {
      path: '/rules',
      name: 'rules',
      component: rulesView,
      meta: { title: '十三号空间站中文站-基础教程-服务器规则' }
    }
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router;