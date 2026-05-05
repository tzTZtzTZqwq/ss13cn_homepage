import { createApp } from 'vue'
import App from './App.vue'
import router from './router/index.js'
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '十三号空间站中文站-太空背景下的多人角色扮演游戏-spacestation13CN';
  next();
});

const app = createApp(App)
app.use(router)
app.mount('#app')
