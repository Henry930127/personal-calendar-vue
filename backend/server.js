require('dotenv').config()

const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')

const app = express()
const port = Number(process.env.PORT) || 3000

app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  charset: process.env.DB_CHARSET || 'utf8mb4'
})

db.connect((err) => {
  if (err) {
    console.error('資料庫連線失敗：', err)
    return
  }

  console.log('資料庫連線成功')
})

const DEFAULT_USER_ID = 1

const addLog = (todoId, action, message) => {
  const sql = `
    INSERT INTO todo_logs (todo_id, action, message)
    VALUES (?, ?, ?)
  `

  db.query(sql, [todoId, action, message], (err) => {
    if (err) {
      console.error('新增操作紀錄失敗：', err)
    }
  })
}

app.get('/', (req, res) => {
  res.send('Todo API is running - new version')
})

app.get('/categories', (req, res) => {
  const sql = 'SELECT * FROM categories ORDER BY id ASC'

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err)
      res.status(500).json({ message: '分類查詢失敗' })
      return
    }

    res.json(results)
  })
})

app.get('/todos', (req, res) => {
  const sql = `
    SELECT
      todos.id,
      todos.title,
      todos.status,
      todos.priority,
      todos.due_date,
      todos.note,
      todos.created_at,
      todos.updated_at,
      categories.id AS category_id,
      categories.name AS category_name,
      categories.color AS category_color,
      users.username
    FROM todos
    LEFT JOIN categories ON todos.category_id = categories.id
    LEFT JOIN users ON todos.user_id = users.id
    ORDER BY todos.id ASC
  `

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err)
      res.status(500).json({ message: '查詢失敗' })
      return
    }

    res.json(results)
  })
})

app.post('/todos', (req, res) => {
  const { title, category_id, priority, due_date, note } = req.body

  if (!title || title.trim() === '') {
    res.status(400).json({ message: '請輸入待辦事項' })
    return
  }

  const sql = `
    INSERT INTO todos
    (title, status, user_id, category_id, priority, due_date, note)
    VALUES (?, '未完成', ?, ?, ?, ?, ?)
  `

  db.query(
    sql,
    [
      title.trim(),
      DEFAULT_USER_ID,
      category_id || 1,
      priority || '普通',
      due_date || null,
      note || null
    ],
    (err, result) => {
      if (err) {
        console.error(err)
        res.status(500).json({ message: '新增失敗' })
        return
      }

      addLog(result.insertId, '新增', `新增待辦事項：${title.trim()}`)

      res.json({
        message: '新增成功',
        id: result.insertId
      })
    }
  )
})

app.put('/todos/:id', (req, res) => {
  const { id } = req.params
  const { title, category_id, priority, due_date, note } = req.body

  if (!title || title.trim() === '') {
    res.status(400).json({ message: '請輸入待辦事項' })
    return
  }

  const sql = `
    UPDATE todos
    SET
      title = ?,
      category_id = ?,
      priority = ?,
      due_date = ?,
      note = ?
    WHERE id = ?
  `

  db.query(
    sql,
    [
      title.trim(),
      category_id || 1,
      priority || '普通',
      due_date || null,
      note || null,
      id
    ],
    (err) => {
      if (err) {
        console.error(err)
        res.status(500).json({ message: '修改失敗' })
        return
      }

      addLog(id, '修改', `修改待辦事項：${title.trim()}`)

      res.json({ message: '修改成功' })
    }
  )
})

app.put('/todos/:id/done', (req, res) => {
  const { id } = req.params

  const sql = `
    UPDATE todos
    SET status = '已完成'
    WHERE id = ?
  `

  db.query(sql, [id], (err) => {
    if (err) {
      console.error(err)
      res.status(500).json({ message: '修改失敗' })
      return
    }

    addLog(id, '完成', '將待辦事項標記為已完成')

    res.json({ message: '修改成功' })
  })
})

app.put('/todos/:id/undone', (req, res) => {
  const { id } = req.params

  const sql = `
    UPDATE todos
    SET status = '未完成'
    WHERE id = ?
  `

  db.query(sql, [id], (err) => {
    if (err) {
      console.error(err)
      res.status(500).json({ message: '修改失敗' })
      return
    }

    addLog(id, '恢復', '將待辦事項恢復為未完成')

    res.json({ message: '修改成功' })
  })
})

app.delete('/todos/:id', (req, res) => {
  const { id } = req.params

  const selectSql = 'SELECT title FROM todos WHERE id = ?'

  db.query(selectSql, [id], (selectErr, selectResult) => {
    if (selectErr) {
      console.error(selectErr)
      res.status(500).json({ message: '刪除失敗' })
      return
    }

    const todoTitle = selectResult[0]?.title || '未知事項'

    const deleteSql = 'DELETE FROM todos WHERE id = ?'

    db.query(deleteSql, [id], (deleteErr) => {
      if (deleteErr) {
        console.error(deleteErr)
        res.status(500).json({ message: '刪除失敗' })
        return
      }

      addLog(id, '刪除', `刪除待辦事項：${todoTitle}`)

      res.json({ message: '刪除成功' })
    })
  })
})

app.get('/logs', (req, res) => {
  const sql = `
    SELECT
      todo_logs.id,
      todo_logs.todo_id,
      todo_logs.action,
      todo_logs.message,
      todo_logs.created_at
    FROM todo_logs
    ORDER BY todo_logs.id DESC
    LIMIT 50
  `

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err)
      res.status(500).json({ message: '操作紀錄查詢失敗' })
      return
    }

    res.json(results)
  })
})

app.get('/stats', (req, res) => {
  const sql = 'SELECT status, priority FROM todos'

  db.query(sql, (err, results) => {
    if (err) {
      console.error('統計資料查詢失敗：', err)

      res.status(500).json({
        message: '統計資料查詢失敗',
        error: err.message
      })

      return
    }

    const total = results.length
    const undone = results.filter(todo => todo.status === '未完成').length
    const done = results.filter(todo => todo.status === '已完成').length
    const highPriority = results.filter(todo => todo.priority === '高').length

    res.json({
      total,
      undone,
      done,
      high_priority: highPriority
    })
  })
})

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`)
})