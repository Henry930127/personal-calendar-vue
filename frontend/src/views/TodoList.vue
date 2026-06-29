    <template>
    <div class="page-card">
        <div class="page-header">
        <div>
            <h1>待辦列表</h1>
            <p>管理所有待辦事項，可以新增、修改、完成與刪除。</p>
        </div>
        </div>

        <section class="form-card">
        <h2>{{ editingId ? '修改待辦事項' : '新增待辦事項' }}</h2>

        <div class="form-grid">
            <div class="form-item">
            <label>事項名稱</label>
            <input v-model="form.title" type="text" placeholder="例如：完成期末報告" />
            </div>

            <div class="form-item">
            <label>分類</label>
            <select v-model="form.category_id">
                <option
                v-for="category in categories"
                :key="category.id"
                :value="category.id"
                >
                {{ category.name }}
                </option>
            </select>
            </div>

            <div class="form-item">
            <label>優先程度</label>
            <select v-model="form.priority">
                <option value="低">低</option>
                <option value="普通">普通</option>
                <option value="高">高</option>
            </select>
            </div>

            <div class="form-item">
            <label>截止日期</label>
            <input v-model="form.due_date" type="date" />
            </div>

            <div class="form-item full">
            <label>備註</label>
            <textarea v-model="form.note" rows="3" placeholder="可輸入補充說明"></textarea>
            </div>
        </div>

        <div class="form-actions">
            <button class="primary-btn" @click="submitTodo">
            {{ editingId ? '儲存修改' : '新增資料' }}
            </button>

            <button v-if="editingId" class="gray-btn" @click="cancelEdit">
            取消修改
            </button>
        </div>
        </section>

        <section class="toolbar">
        <button :class="{ active: filterStatus === '全部' }" @click="filterStatus = '全部'">
            全部
        </button>
        <button :class="{ active: filterStatus === '未完成' }" @click="filterStatus = '未完成'">
            未完成
        </button>
        <button :class="{ active: filterStatus === '已完成' }" @click="filterStatus = '已完成'">
            已完成
        </button>
        </section>

        <table>
        <thead>
            <tr>
            <th>序號</th>
            <th>事項名稱</th>
            <th>分類</th>
            <th>優先程度</th>
            <th>截止日期</th>
            <th>狀態</th>
            <th>操作</th>
            </tr>
        </thead>

        <tbody>
            <tr v-for="(todo, index) in filteredTodos" :key="todo.id">
            <td>{{ index + 1 }}</td>

            <td class="title-cell">
                <span :class="{ doneText: todo.status === '已完成' }">
                {{ todo.title }}
                </span>
                <small v-if="todo.note">{{ todo.note }}</small>
            </td>

            <td>
                <span class="category">
                {{ todo.category_name || '未分類' }}
                </span>
            </td>

            <td>
                <span class="priority" :class="priorityClass(todo.priority)">
                {{ todo.priority }}
                </span>
            </td>

            <td>{{ formatDate(todo.due_date) }}</td>

            <td>
                <span class="status" :class="todo.status === '已完成' ? 'done' : 'undone'">
                {{ todo.status }}
                </span>
            </td>

            <td class="actions">
                <button class="edit-btn" @click="startEdit(todo)">
                修改
                </button>

                <button
                v-if="todo.status !== '已完成'"
                class="done-btn"
                @click="markDone(todo.id)"
                >
                完成
                </button>

                <button
                v-else
                class="undo-btn"
                @click="markUndone(todo.id)"
                >
                恢復
                </button>

                <button class="delete-btn" @click="deleteTodo(todo.id)">
                刪除
                </button>
            </td>
            </tr>
        </tbody>
        </table>

        <p v-if="filteredTodos.length === 0" class="empty">
        目前沒有符合條件的待辦事項
        </p>
    </div>
    </template>

    <script setup>
    import { computed, onMounted, ref } from 'vue'

    const API_URL = 'http://localhost:3000'

    const todos = ref([])
    const categories = ref([])
    const filterStatus = ref('全部')
    const editingId = ref(null)

    const form = ref({
    title: '',
    category_id: 1,
    priority: '普通',
    due_date: '',
    note: ''
    })

    const getTodos = async () => {
    const response = await fetch(`${API_URL}/todos`)
    todos.value = await response.json()
    }

    const getCategories = async () => {
    const response = await fetch(`${API_URL}/categories`)
    categories.value = await response.json()

    if (categories.value.length > 0) {
        form.value.category_id = categories.value[0].id
    }
    }

    const resetForm = () => {
    form.value = {
        title: '',
        category_id: categories.value[0]?.id || 1,
        priority: '普通',
        due_date: '',
        note: ''
    }

    editingId.value = null
    }

    const submitTodo = async () => {
    if (form.value.title.trim() === '') {
        alert('請輸入事項名稱')
        return
    }

    const payload = {
        title: form.value.title,
        category_id: form.value.category_id,
        priority: form.value.priority,
        due_date: form.value.due_date || null,
        note: form.value.note || null
    }

    if (editingId.value) {
        await fetch(`${API_URL}/todos/${editingId.value}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
        })
    } else {
        await fetch(`${API_URL}/todos`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
        })
    }

    resetForm()
    getTodos()
    }

    const startEdit = (todo) => {
    editingId.value = todo.id

    form.value = {
        title: todo.title,
        category_id: todo.category_id || 1,
        priority: todo.priority || '普通',
        due_date: todo.due_date ? String(todo.due_date).slice(0, 10) : '',
        note: todo.note || ''
    }

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
    }

    const cancelEdit = () => {
    resetForm()
    }

    const markDone = async (id) => {
    await fetch(`${API_URL}/todos/${id}/done`, {
        method: 'PUT'
    })

    getTodos()
    }

    const markUndone = async (id) => {
    await fetch(`${API_URL}/todos/${id}/undone`, {
        method: 'PUT'
    })

    getTodos()
    }

    const deleteTodo = async (id) => {
    const result = confirm('確定要刪除這筆待辦事項嗎？')

    if (!result) {
        return
    }

    await fetch(`${API_URL}/todos/${id}`, {
        method: 'DELETE'
    })

    getTodos()
    }

    const filteredTodos = computed(() => {
    if (filterStatus.value === '全部') {
        return todos.value
    }

    return todos.value.filter(todo => todo.status === filterStatus.value)
    })

    const formatDate = (date) => {
    if (!date) {
        return '未設定'
    }

    return String(date).slice(0, 10)
    }

    const priorityClass = (priority) => {
    if (priority === '高') return 'high'
    if (priority === '低') return 'low'
    return 'normal'
    }

    onMounted(() => {
    getCategories()
    getTodos()
    })
    </script>