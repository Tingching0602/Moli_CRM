<template>
  <div>
    <div class="page-header">
      <div class="page-title">合作</div>
      <div class="page-sub">品牌合作進度追蹤</div>
    </div>

    <button class="add-btn" @click="showForm = !showForm">
      {{ showForm ? '✕ 收起' : '+ 新增合作' }}
    </button>

    <!-- 表單 -->
    <div v-if="showForm" class="form-box">
      <div class="form-title">
        {{ editing ? '編輯合作' : '新增品牌合作' }}
        <button class="btn-icon" @click="cancelForm">✕</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>品牌名稱 *</label>
          <input v-model="form.brand" placeholder="e.g. 安奈兒" />
        </div>
        <div class="form-group">
          <label>窗口</label>
          <input v-model="form.contact" placeholder="聯絡人名稱" />
        </div>
        <div class="form-group">
          <label>發文截止</label>
          <input type="date" v-model="form.deadline" />
        </div>
        <div class="form-group">
          <label>報酬 (NT$)</label>
          <input type="number" v-model.number="form.fee" placeholder="0" />
        </div>
        <div class="form-group">
          <label>商品是否寄出</label>
          <select v-model="form.shipped">
            <option>未寄</option>
            <option>已寄</option>
          </select>
        </div>
        <div class="form-group">
          <label>狀態</label>
          <select v-model="form.status">
            <option>洽談中</option>
            <option>確認合作</option>
            <option>製作中</option>
            <option>已發文</option>
            <option>完成收款</option>
          </select>
        </div>
        <div class="form-group full">
          <label>備注</label>
          <textarea v-model="form.note" placeholder="合作內容、注意事項"></textarea>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn-primary" @click="save" :disabled="!form.brand">儲存</button>
        <button class="btn-secondary" @click="cancelForm">取消</button>
      </div>
    </div>

    <!-- 合作清單 -->
    <div v-if="collabs.length">
      <div v-for="c in collabs" :key="c.id" class="card" style="margin-bottom:12px">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:8px">
          <div>
            <div style="font-size:14px;font-weight:500">
              {{ c.brand }}
              <span v-if="c.contact" style="font-size:12px;color:var(--text-secondary);font-weight:400"> / {{ c.contact }}</span>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px">
              {{ c.deadline ? '截止 ' + c.deadline : '' }}
              {{ c.fee ? '· NT$' + fmt(c.fee) : '' }}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="tag tag-collab">{{ c.status }}</span>
            <button class="btn-icon" @click="editCollab(c)" title="編輯">✎</button>
            <button class="btn-icon danger" @click="deleteCollab(c.id)" title="刪除">✕</button>
          </div>
        </div>
        <div class="collab-steps">
          <span class="step" :class="{ done: c.shipped === '已寄' }">商品{{ c.shipped }}</span>
          <span class="step" :class="{ done: ['製作中','已發文','完成收款'].includes(c.status) }">製作中</span>
          <span class="step" :class="{ done: ['已發文','完成收款'].includes(c.status) }">已發文</span>
          <span class="step" :class="{ done: c.status === '完成收款', urgent: isUrgent(c) }">收款</span>
        </div>
        <div v-if="c.note" style="font-size:11px;color:var(--text-muted);margin-top:10px">{{ c.note }}</div>
      </div>
    </div>
    <div v-else class="empty-state">還沒有合作紀錄</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../api'

const collabs = ref([])
const showForm = ref(false)
const editing = ref(null)

const defaultForm = () => ({ brand: '', contact: '', deadline: '', fee: 0, shipped: '未寄', status: '洽談中', note: '' })
const form = ref(defaultForm())
const fmt = (n) => (n || 0).toLocaleString()

const today = new Date().toISOString().slice(0, 10)
const isUrgent = (c) => c.deadline && c.deadline <= today && !['完成收款', '已發文'].includes(c.status)

async function load() { collabs.value = await api.getCollabs() }

async function save() {
  if (!form.value.brand) return
  if (editing.value) {
    await api.updateCollab(editing.value, form.value)
  } else {
    await api.createCollab(form.value)
  }
  cancelForm()
  load()
}

function editCollab(c) {
  editing.value = c.id
  form.value = { ...c }
  showForm.value = true
}

async function deleteCollab(id) {
  if (!confirm('確定刪除這筆合作？')) return
  await api.deleteCollab(id)
  load()
}

function cancelForm() {
  showForm.value = false
  editing.value = null
  form.value = defaultForm()
}

onMounted(load)
</script>
