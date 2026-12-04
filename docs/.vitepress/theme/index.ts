import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import HomeActions from './components/HomeActions.vue'
import LangSwitcher from './components/LangSwitcher.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'home-hero-actions-after': () => h(HomeActions),
      'nav-bar-content-after': () => h(LangSwitcher),
    }),
}
