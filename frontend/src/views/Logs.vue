<template>
  <div class="page-card">
    <div class="page-header">
      <div>
        <h1>操作紀錄</h1>
        <p>顯示最近的新增、修改、完成、恢復與刪除紀錄。</p>
      </div>

      <button class="primary-btn" @click="getLogs">
        重新整理
      </button>
    </div>

    <table>
      <thead>
        <tr>
          <th>操作次序</th>
          <th>工作編碼</th>
          <th>操作</th>
          <th>內容</th>
          <th>時間</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(log, index) in logs" :key="log.id">
          <td>{{ index + 1 }}</td>
          <td>{{ log.todo_id || '-' }}</td>
          <td>
            <span class="status done">
              {{ log.action }}
            </span>
          </td>
          <td>{{ log.message }}</td>
          <td>{{ formatDateTime(log.created_at) }}</td>
        </tr>
      </tbody>
    </table>

    <p v-if="logs.length === 0" class="empty">
      目前沒有操作紀錄
    </p>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const API_URL = 'http://localhost:3000'

const logs = ref([])

const getLogs = async () => {
  const response = await fetch(`${API_URL}/logs`)
  logs.value = await response.json()
}

const formatDateTime = (value) => {
  if (!value) {
    return '-'
  }

  return String(value).replace('T', ' ').slice(0, 19)
}

onMounted(() => {
  getLogs()
})
</script>