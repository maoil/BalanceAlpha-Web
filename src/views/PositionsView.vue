<template>
  <section class="view-stack">
    <section class="panel">
      <div class="panel-head">
        <h2>持仓列表</h2>
        <div class="actions">
          <el-button :loading="loading" size="small" @click="load">
            <el-icon><Refresh /></el-icon>
          </el-button>
          <el-button :loading="refreshing" size="small" type="primary" @click="refresh">
            刷新行情
          </el-button>
        </div>
      </div>

      <el-table :data="positions" size="small">
        <el-table-column label="产品" min-width="170">
          <template #default="{ row }">
            <strong>{{ row.instrument?.symbol }}</strong>
            <span class="muted-name">{{ row.instrument?.name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="账户" min-width="120">
          <template #default="{ row }">{{ row.account?.account_name }}</template>
        </el-table-column>
        <el-table-column prop="quantity" label="份额" width="120" align="right" />
        <el-table-column label="成本" width="110" align="right">
          <template #default="{ row }">{{ number(row.avg_cost) }}</template>
        </el-table-column>
        <el-table-column label="现价" width="110" align="right">
          <template #default="{ row }">{{ number(row.market_price) }}</template>
        </el-table-column>
        <el-table-column label="市值" width="130" align="right">
          <template #default="{ row }">{{ money(row.market_value) }}</template>
        </el-table-column>
        <el-table-column label="盈亏" width="130" align="right">
          <template #default="{ row }">
            <span :class="row.unrealized_pnl >= 0 ? 'text-positive' : 'text-negative'">
              {{ money(row.unrealized_pnl) }}
            </span>
          </template>
        </el-table-column>
      </el-table>
    </section>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Refresh } from '@element-plus/icons-vue'
import { fetchPositions, refreshPositions } from '../api/positions'
import type { PositionRecord } from '../types/api'

const positions = ref<PositionRecord[]>([])
const loading = ref(false)
const refreshing = ref(false)

function number(value?: number) {
  if (value === undefined || value === null) return '-'
  return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 4 }).format(value)
}

function money(value?: number) {
  if (value === undefined || value === null) return '-'
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 2,
  }).format(value)
}

async function load() {
  loading.value = true
  try {
    positions.value = await fetchPositions()
  } finally {
    loading.value = false
  }
}

async function refresh() {
  refreshing.value = true
  try {
    positions.value = await refreshPositions()
  } finally {
    refreshing.value = false
  }
}

onMounted(load)
</script>

