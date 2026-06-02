<template>
  <div>
    <div class="page-header">
      <div class="page-title">預約</div>
      <div class="page-sub">管理所有預約與款項狀態</div>
    </div>

    <button class="add-btn" @click="showForm = !showForm">
      {{ showForm ? '✕ 收起' : '+ 新增預約' }}
    </button>

    <!-- 表單 -->
    <div v-if="showForm" class="form-box">
      <div class="form-title">
        {{ editing ? '編輯預約' : '新增預約' }}
        <button class="btn-icon" @click="cancelForm">✕</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>客戶 *</label>
          <input v-model="form.client" placeholder="客戶姓名" />
        </div>
        <div class="form-group">
          <label>聯絡方式</label>
          <input v-model="form.contact" placeholder="IG / Line / 電話" />
        </div>
        <div class="form-group">
          <label>服務</label>
          <select v-model="form.service">
            <option>水晶訂製</option>
            <option>課程</option>
            <option>品牌合作</option>
            <option>蜜柑拍攝</option>
          </select>
        </div>
        <div class="form-group">
          <label>日期</label>
          <input type="date" v-model="form.date" />
        </div>
        <div class="form-group">
          <label>時間</label>
          <input type="time" v-model="form.time" />
        </div>
        <div class="form-group"></div>
        <div class="form-divider">款項</div>
        <div class="form-group">
          <label>已付款 (NT$)</label>
          <input type="number" v-model.number="form.paid" placeholder="0" />
        </div>
        <div class="form-group">
          <label>未付款 (NT$)</label>
          <input type="number" v-model.number="form.unpaid" placeholder="0" />
        </div>
      </div>
      <div class="form-actions">
        <button class="btn-primary" @click="save" :disabled="!form.client">儲存</button>
        <button class="btn-secondary" @click="cancelForm">取消</button>
      </div>
    </div>

    <!-- 本週日曆 -->
    <div class="section-label">本週</div>
    <div class="week-grid">
      <div
        v-for="day in weekDays"
        :key="day.dateStr"
        class="day-cell"
        :class="{ today: day.isToday }"
      >
        <div class="day-name">{{ day.name }}</div>
        <div class="day-num">{{ day.num }}</div>
        <div v-for="a in day.appts" :key="a.id" class="appt-chip">{{ a.client }}</div>
      </div>
    </div>

    <!-- 完整清單 -->
    <div class="section-label">所有預約</div>
    <div v-if="appts.length">
      <div v-for="a in sortedAppts" :key="a.id" class="list-item">
        <div class="status-dot" :class="dotClass(a)"></div>
        <div style="flex:1">
          <div class="list-item-title">{{ a.client }} — {{ a.service }}</div>
          <div class="list-item-detail">
            {{ a.date || '日期未定' }} {{ a.time }}{{ a.contact ? ' · ' + a.contact : '' }}
          </div>
        </div>
        <div style="text-align:right;margin-right:8px">
          <div style="display:flex;gap:8px;justify-content:flex-end">
            <span v-if="a.paid > 0" class="amount-paid">已付 NT${{ fmt(a.paid) }}</span>
            <span v-if="a.paid > 0 && a.unpaid > 0" style="color:var(--text-muted)">/</span>
            <span v-if="a.unpaid > 0" class="amount-unpaid">未付 NT${{ fmt(a.unpaid) }}</span>
          </div>
          <div v-if="a.paid + a.unpaid > 0" class="amount-total">合計 NT${{ fmt(a.paid + a.unpaid) }}</div>
        </div>
        <div style="display:flex;gap:4px">
          <button class="btn-icon" @click="editAppt(a)" title="編輯">✎</button>
          <button class="btn-icon danger" @click="deleteAppt(a.id)" title="刪除">✕</button>
        </div>
      </div>
    </div>
    <div v-else class="empty-state">還沒有預約</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from '../api'

const appts = ref([])
const showForm = ref(false)
const editing = ref(null)

const defaultForm = () => ({ client: '', contact: '', service: '水晶訂製', date: '', time: '', paid: 0, unpaid: 0 })
const form = ref(defaultForm())

const fmt = (n) => (n || 0).toLocaleString()

const sortedAppts = computed(() =>
  [...appts.value].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
)

const weekDays = computed(() => {
  const today = new Date()
  const start = new Date(today)
  start.setDate(today.getDate() - today.getDay() + 1)
  const names = ['一', '二', '三', '四', '五', '六', '日']
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    const dateStr = d.toISOString().slice(0, 10)
    return {
      name: names[i],
      num: d.getDate(),
      dateStr,
      isToday: dateStr === today.toISOString().slice(0, 10),
      appts: appts.value.filter(a => a.date === dateStr)
    }
  })
})

function dotClass(a) {
  if (a.unpaid > 0 && a.paid > 0) return 'dot-burlap'
  if (a.unpaid > 0) return 'dot-danger'
  return 'dot-sage'
}

async function load() { appts.value = await api.getAppointments() }

async function save() {
  if (!form.value.client) return
  if (editing.value) {
    await api.updateAppointment(editing.value, form.value)
  } else {
    await api.createAppointment(form.value)
  }
  cancelForm()
  load()
}

function editAppt(a) {
  editing.value = a.id
  form.value = { ...a }
  showForm.value = true
}

async function deleteAppt(id) {
  if (!confirm('確定刪除這筆預約？')) return
  await api.deleteAppointment(id)
  load()
}

function cancelForm() {
  showForm.value = false
  editing.value = null
  form.value = defaultForm()
}

onMounted(load)
</script>
