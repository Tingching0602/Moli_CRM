<template>
  <div>
    <div class="page-header">
      <div class="page-title">收入</div>
      <div class="page-sub">各服務收入分析與未收款追蹤</div>
    </div>

    <div class="metric-grid">
      <div class="metric-card">
        <div class="metric-label">已收合計</div>
        <div class="metric-value sage">NT${{ fmt(totalPaid) }}</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">待收合計</div>
        <div class="metric-value danger">NT${{ fmt(totalUnpaid) }}</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">合作收款</div>
        <div class="metric-value">NT${{ fmt(collabIncome) }}</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">總計</div>
        <div class="metric-value">NT${{ fmt(totalPaid + collabIncome) }}</div>
      </div>
    </div>

    <div class="section-label">各服務已收款</div>
    <div v-if="serviceBreakdown.length" style="margin-bottom:28px">
      <div v-for="item in serviceBreakdown" :key="item.service" class="income-bar-row">
        <div class="income-bar-label">{{ item.service }}</div>
        <div class="income-bar-wrap">
          <div class="income-bar-fill" :style="{ width: item.pct + '%' }"></div>
        </div>
        <div class="income-bar-val">NT${{ fmt(item.amount) }}</div>
      </div>
    </div>
    <div v-else class="empty-state" style="margin-bottom:28px">新增預約後即可看到分析</div>

    <div class="section-label">未收款項</div>
    <div v-if="unpaidAppts.length">
      <div v-for="a in unpaidAppts" :key="a.id" class="list-item">
        <div class="status-dot dot-danger"></div>
        <div style="flex:1">
          <div class="list-item-title">{{ a.client }} — {{ a.service }}</div>
          <div class="list-item-detail">{{ a.date }}{{ a.contact ? ' · ' + a.contact : '' }}</div>
        </div>
        <span class="amount-unpaid">NT${{ fmt(a.unpaid) }}</span>
      </div>
    </div>
    <div v-else class="empty-state">🎉 全部已收款！</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from '../api'

const appts = ref([])
const collabs = ref([])

const fmt = (n) => (n || 0).toLocaleString()

const totalPaid = computed(() => appts.value.reduce((s, a) => s + (a.paid || 0), 0))
const totalUnpaid = computed(() => appts.value.reduce((s, a) => s + (a.unpaid || 0), 0))
const collabIncome = computed(() => collabs.value.filter(c => c.status === '完成收款').reduce((s, c) => s + (c.fee || 0), 0))
const unpaidAppts = computed(() => appts.value.filter(a => a.unpaid > 0))

const serviceBreakdown = computed(() => {
  const map = {}
  appts.value.forEach(a => {
    map[a.service] = (map[a.service] || 0) + (a.paid || 0)
  })
  const entries = Object.entries(map).sort((a, b) => b[1] - a[1])
  const max = entries[0]?.[1] || 1
  return entries.map(([service, amount]) => ({
    service,
    amount,
    pct: Math.round(amount / max * 100)
  }))
})

onMounted(async () => {
  ;[appts.value, collabs.value] = await Promise.all([api.getAppointments(), api.getCollabs()])
})
</script>
