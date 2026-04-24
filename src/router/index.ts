import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import InstrumentsView from '../views/InstrumentsView.vue'
import PositionsView from '../views/PositionsView.vue'
import SettingsView from '../views/SettingsView.vue'
import SignalsView from '../views/SignalsView.vue'
import TradesView from '../views/TradesView.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/positions', name: 'positions', component: PositionsView },
    { path: '/signals', name: 'signals', component: SignalsView },
    { path: '/instruments', name: 'instruments', component: InstrumentsView },
    { path: '/trades', name: 'trades', component: TradesView },
    { path: '/settings', name: 'settings', component: SettingsView },
  ],
})

