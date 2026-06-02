<template>
  <div>
    <div class="page-header">
      <div class="page-title">客戶</div>
      <div class="page-sub">管理所有客戶資料與付款狀態</div>
    </div>

    <button class="add-btn" @click="showForm = !showForm">
      {{ showForm ? '✕ 收起' : '+ 新增客戶' }}
    </button>

    <!-- 新增表單 -->
    <div v-if="showForm" class="form-box">
      <div class="form-title">
        {{ editing ? '編輯客戶' : '新增客戶' }}
        <button class="btn-icon" @click="cancelForm">✕</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>姓名 *</label>
          <input v-model="form.name" placeholder="客戶姓名" />
        </div>
        <div class="form-group">
          <label>聯絡方式</label>
          <input v-model="form.contact" placeholder="IG / Line / 電話" />
        </div>
        <div class="form-group">
          <label>類型</label>
          <select v-model="form.type">
            <option>水晶客戶</option>
            <option>課程學員</option>
            <option>品牌窗口</option>
          </select>
        </div>
        <div class="form-group">
          <label>付款狀況</label>
          <select v-model="form.pay">
            <option>已付</option>
            <option>未付</option>
            <option>部分</option>
          </select>
        </div>
        <div class="form-group">
          <label>是否老客</label>
          <select v-model="form.returning">
            <option>新客</option>
            <option>老客</option>
          </select>
        </div>
        <div class="form-group">
          <label>容易延期？</label>
          <select v-model="form.delay">
            <option>正常</option>
            <option>容易拖延</option>
          </select>
        </div>
        <div class="form-group full">
          <label>偏好 / 備注</label>
          <textarea v-model="form.note" placeholder="e.g. 喜歡自選設計、通常週末才回訊息"></textarea>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn-primary" @click="save" :disabled="!form.name">儲存</button>
        <button class="btn-secondary" @click="cancelForm">取消</button>
      </div>
    </div>

    <!-- 客戶卡片 -->
    <div v-if="clients.length" class="card-grid">
      <div v-for="c in clients" :key="c.id" class="client-card">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <div class="avatar">{{ c.name.slice(0, 2) }}</div>
          <div>
            <div style="font-size:14px;font-weight:500">{{ c.name }}</div>
            <div style="font-size:12px;color:var(--text-secondary)">{{ c.type }}</div>
          </div>
          <div style="margin-left:auto;display:flex;gap:4px">
            <button class="btn-icon" @click="editClient(c)" title="編輯">✎</button>
            <button class="btn-icon danger" @click="deleteClient(c.id)" title="刪除">✕</button>
          </div>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px">
          <span class="tag" :class="c.returning === '老客' ? 'tag-sage' : 'tag-warm'">{{ c.returning }}</span>
          <span class="tag" :class="c.pay === '已付' ? 'tag-sage' : 'tag-danger'">{{ c.pay }}</span>
          <span v-if="c.delay === '容易拖延'" class="tag tag-danger">易延期</span>
        </div>
        <div v-if="c.note" style="font-size:11px;color:var(--text-muted)">{{ c.note }}</div>
        <div v-if="c.contact" style="font-size:11px;color:var(--text-muted);margin-top:6px">{{ c.contact }}</div>
      </div>
    </div>
    <div v-else class="empty-state">還沒有客戶，點上方新增</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../api'

const clients = ref([])
const showForm = ref(false)
const editing = ref(null)

const defaultForm = () => ({ name: '', contact: '', type: '水晶客戶', pay: '未付', returning: '新客', delay: '正常', note: '' })
const form = ref(defaultForm())

async function load() {
  clients.value = await api.getClients()
}

async function save() {
  if (!form.value.name) return
  if (editing.value) {
    await api.updateClient(editing.value, form.value)
  } else {
    await api.createClient(form.value)
  }
  cancelForm()
  load()
}

function editClient(c) {
  editing.value = c.id
  form.value = { ...c }
  showForm.value = true
}

async function deleteClient(id) {
  if (!confirm('確定刪除這位客戶？')) return
  await api.deleteClient(id)
  load()
}

function cancelForm() {
  showForm.value = false
  editing.value = null
  form.value = defaultForm()
}

onMounted(load)
</script>
