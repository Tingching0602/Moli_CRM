<template>
  <div class="app-layout">
    <!-- 側邊欄 -->
    <aside class="sidebar">
      <div class="sidebar-logo">
        <h1>墨梨<span>工作室</span></h1>
        <p>工作管理系統</p>
      </div>
      <nav>
        <div
          v-for="item in navItems"
          :key="item.key"
          class="nav-item"
          :class="{ active: activeTab === item.key }"
          @click="activeTab = item.key"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          {{ item.label }}
        </div>
      </nav>
    </aside>

    <!-- 主內容 -->
    <main class="main-content">
      <OverviewTab v-if="activeTab === 'overview'" />
      <ClientsTab v-else-if="activeTab === 'clients'" />
      <ScheduleTab v-else-if="activeTab === 'schedule'" />
      <IncomeTab v-else-if="activeTab === 'income'" />
      <CollabTab v-else-if="activeTab === 'collab'" />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import OverviewTab from './components/OverviewTab.vue'
import ClientsTab from './components/ClientsTab.vue'
import ScheduleTab from './components/ScheduleTab.vue'
import IncomeTab from './components/IncomeTab.vue'
import CollabTab from './components/CollabTab.vue'

const activeTab = ref('overview')

const navItems = [
  { key: 'overview', icon: '◈', label: '總覽' },
  { key: 'clients',  icon: '◉', label: '客戶' },
  { key: 'schedule', icon: '◷', label: '預約' },
  { key: 'income',   icon: '◎', label: '收入' },
  { key: 'collab',   icon: '◈', label: '合作' },
]
</script>
