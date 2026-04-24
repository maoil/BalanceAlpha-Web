<template>
  <el-container class="app-shell">
    <el-aside class="app-sidebar" width="236px">
      <div class="brand">
        <div class="brand-mark">BA</div>
        <div>
          <div class="brand-name">BalanceAlpha</div>
          <div class="brand-subtitle">Portfolio Console</div>
        </div>
      </div>

      <el-menu
        class="nav-menu"
        :default-active="route.path"
        router
        background-color="transparent"
      >
        <el-menu-item index="/">
          <el-icon><DataBoard /></el-icon>
          <span>仪表盘</span>
        </el-menu-item>
        <el-menu-item index="/positions">
          <el-icon><PieChart /></el-icon>
          <span>持仓</span>
        </el-menu-item>
        <el-menu-item index="/signals">
          <el-icon><TrendCharts /></el-icon>
          <span>信号</span>
        </el-menu-item>
        <el-menu-item index="/instruments">
          <el-icon><Collection /></el-icon>
          <span>产品</span>
        </el-menu-item>
        <el-menu-item index="/trades">
          <el-icon><Switch /></el-icon>
          <span>交易</span>
        </el-menu-item>
        <el-menu-item index="/settings">
          <el-icon><Setting /></el-icon>
          <span>参数</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="topbar" height="58px">
        <div class="topbar-title">{{ title }}</div>
        <div class="topbar-meta">API /api/v1</div>
      </el-header>
      <el-main class="page-body">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  Collection,
  DataBoard,
  PieChart,
  Setting,
  Switch,
  TrendCharts,
} from '@element-plus/icons-vue'

const route = useRoute()

const title = computed(() => {
  const titles: Record<string, string> = {
    '/': '组合总览',
    '/positions': '持仓管理',
    '/signals': '策略信号',
    '/instruments': '产品管理',
    '/trades': '交易记录',
    '/settings': '参数配置',
  }
  return titles[route.path] || 'BalanceAlpha'
})
</script>

