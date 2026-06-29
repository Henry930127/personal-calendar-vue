<template>
  <div class="page-card">
    <div class="page-header">
      <div>
        <h1>統計資料</h1>
        <p>顯示目前待辦事項的數量統計。</p>
      </div>

      <button class="primary-btn" @click="getStats">
        重新整理
      </button>
    </div>

    <p v-if="isLoading" class="loading">
      資料載入中...
    </p>

    <p v-if="errorMessage" class="error-message">
      {{ errorMessage }}
    </p>

    <div v-if="!isLoading && !errorMessage" class="stats-grid">
      <div class="stat-box">
        <span>全部事項</span>
        <strong>{{ Number(stats.total) || 0 }}</strong>
      </div>

      <div class="stat-box">
        <span>未完成</span>
        <strong>{{ Number(stats.undone) || 0 }}</strong>
      </div>

      <div class="stat-box">
        <span>已完成</span>
        <strong>{{ Number(stats.done) || 0 }}</strong>
      </div>

      <div class="stat-box">
        <span>高優先事項</span>
        <strong>{{ Number(stats.high_priority) || 0 }}</strong>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const API_URL = 'http://localhost:3000'

const stats = ref({
  total: 0,
  undone: 0,
  done: 0,
  high_priority: 0
})

const isLoading = ref(false)
const errorMessage = ref('')

const getStats = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const response = await fetch(`${API_URL}/stats`)
    const data = await response.json()

    if (!response.ok) {
      errorMessage.value = data.error || data.message || '統計資料查詢失敗'
      return
    }

    stats.value = {
      total: data.total || 0,
      undone: data.undone || 0,
      done: data.done || 0,
      high_priority: data.high_priority || 0
    }
  } catch (error) {
    errorMessage.value = '無法連接後端 API，請確認 node server.js 是否正在執行'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  getStats()
})
</script>

<style scoped>
.loading {
  color: #3f51b5;
  font-weight: bold;
}

.error-message {
  background: #f8d7da;
  color: #721c24;
  padding: 14px 18px;
  border-radius: 10px;
  margin-top: 20px;
}
</style>