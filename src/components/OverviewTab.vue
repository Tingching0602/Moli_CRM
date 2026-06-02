<template>
  <div>
    <div class="page-header">
      <div class="page-title">總覽</div>
      <div class="page-sub">{{ today }} · 歡迎回來</div>
    </div>

    <div class="metric-grid">
      <div class="metric-card">
        <div class="metric-label">本月已收</div>
        <div class="metric-value sage">NT${{ fmt(totalPaid) }}</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">待收款</div>
        <div class="metric-value danger">NT${{ fmt(totalUnpaid) }}</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">客戶數</div>
        <div class="metric-value">{{ clients.length }}</div>
      </div>
      <div class="metric-card">
        <div class="metric-label">近期預約</div>
        <div class="metric-value">{{ upcomingCount }}</div>
      </div>
    </div>

    <div class="section-label">近期預約</div>
    <div v-if="upcomingAppts.length">
      <div v-for="a in upcomingAppts" :key="a.id" class="list-item">
        <div class="status-dot" :class="dotClass(a)"></div>
        <div style="flex:1">
          <div class="list-item-title">{{ a.client }} — {{ a.service }}</div>
          <div class="list-item-detail">{{ a.date }} {{ a.time }}{{ a.contact ? ' · ' + a.contact : '' }}</div>
        </div>
        <div style="text-align:right">
          <span v-if="a.unpaid > 0" class="amount-unpaid">未付 NT${{ fmt(a.unpaid) }}</span>
          <span v-else class="tag tag-sage">全額已付</span>
        </div>
      </div>
    </div>
    <div v-else class="empty-state">沒有近期預約</div>

    <hr class="divider" />

    <div class="section-label">進行中合作</div>
    <div v-if="activeCollabs.length">
      <div v-for="c in activeCollabs" :key="c.id" class="list-item">
        <div style="flex:1">
          <div class="list-item-title">{{ c.brand }}</div>
          <div class="list-item-detail">{{ c.status }}{{ c.deadline ? ' · 截止 ' + c.deadline : '' }}</div>
        </div>
        <span class="tag tag-collab">{{ c.shipped }}</span>
      </div>
    </div>
    <div v-else class="empty-state">沒有進行中合作</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from '../api'

const clients = ref([])
const appts = ref([])
const collabs = ref([])

const today = new Date().toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })
const todayStr = new Date().toISOString().slice(0, 10)

const fmt = (n) => (n || 0).toLocaleString()

const totalPaid = computed(() => appts.value.reduce((s, a) => s + (a.paid || 0), 0))
const totalUnpaid = computed(() => appts.value.reduce((s, a) => s + (a.unpaid || 0), 0))
const upcomingAppts = computed(() => appts.value.filter(a => a.date >= todayStr).slice(0, 4))
const upcomingCount = computed(() => upcomingAppts.value.length)
const activeCollabs = computed(() => collabs.value.filter(c => c.status !== '完成收款').slice(0, 4))

function dotClass(a) {
  if (a.unpaid > 0 && a.paid > 0) return 'dot-burlap'
  if (a.unpaid > 0) return 'dot-danger'
  return 'dot-sage'
}

onMounted(async () => {
  ;[clients.value, appts.value, collabs.value] = await Promise.all([
    api.getClients(), api.getAppointments(), api.getCollabs()
  ])
})
</script>
