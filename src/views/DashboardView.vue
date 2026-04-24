<template>
  <section class="view-stack">
    <div class="metric-grid">
      <div class="metric-card">
        <span>总市值</span>
        <strong>{{ money(snapshot?.totals.market_value) }}</strong>
      </div>
      <div class="metric-card">
        <span>总成本</span>
        <strong>{{ money(snapshot?.totals.cost) }}</strong>
      </div>
      <div class="metric-card">
        <span>浮动盈亏</span>
        <strong :class="pnlClass(snapshot?.totals.unrealized_pnl)">
          {{ money(snapshot?.totals.unrealized_pnl) }}
        </strong>
      </div>
      <div class="metric-card">
        <span>持仓数量</span>
        <strong>{{ snapshot?.totals.position_count ?? '-' }}</strong>
      </div>
    </div>

    <el-row :gutter="16">
      <el-col :lg="12" :span="24">
        <section class="panel">
          <div class="panel-head">
            <h2>账户</h2>
            <el-button :loading="loading" size="small" @click="load">
              <el-icon><Refresh /></el-icon>
            </el-button>
          </div>
          <el-table :data="snapshot?.accounts || []" size="small">
            <el-table-column prop="account_name" label="账户" min-width="130" />
            <el-table-column label="市值" width="120" align="right">
              <template #default="{ row }">{{ money(row.summary.market_value) }}</template>
            </el-table-column>
            <el-table-column label="盈亏" width="120" align="right">
              <template #default="{ row }">
                <span :class="pnlClass(row.summary.unrealized_pnl)">
                  {{ money(row.summary.unrealized_pnl) }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </section>
      </el-col>

      <el-col :lg="12" :span="24">
        <section class="panel">
          <div class="panel-head">
            <h2>待处理信号</h2>
          </div>
          <el-table :data="snapshot?.pending_signals || []" size="small">
            <el-table-column label="产品" min-width="130">
              <template #default="{ row }">{{ row.instrument?.symbol }}</template>
            </el-table-column>
            <el-table-column prop="signal_type" label="信号" width="110" />
            <el-table-column prop="priority" label="优先级" width="86" align="right" />
          </el-table>
        </section>
      </el-col>
    </el-row>

    <section class="panel">
      <div class="panel-head">
        <h2>最近交易</h2>
      </div>
      <el-table :data="snapshot?.recent_trades || []" size="small">
        <el-table-column prop="trade_date" label="日期" width="120" />
        <el-table-column label="产品" min-width="150">
          <template #default="{ row }">{{ row.instrument?.symbol }} {{ row.instrument?.name }}</template>
        </el-table-column>
        <el-table-column prop="side" label="方向" width="80" />
        <el-table-column label="金额" width="130" align="right">
          <template #default="{ row }">{{ money(row.amount) }}</template>
        </el-table-column>
      </el-table>
    </section>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Refresh } from '@element-plus/icons-vue'
import { fetchDashboard } from '../api/dashboard'
import type { DashboardSnapshot } from '../types/api'

const snapshot = ref<DashboardSnapshot | null>(null)
const loading = ref(false)

function money(value?: number) {
  if (value === undefined || value === null) return '-'
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 2,
  }).format(value)
}

function pnlClass(value?: number) {
  if (!value) return ''
  return value > 0 ? 'text-positive' : 'text-negative'
}

async function load() {
  loading.value = true
  try {
    snapshot.value = await fetchDashboard()
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

