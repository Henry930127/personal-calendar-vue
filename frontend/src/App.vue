<template>
  <div class="app">
    <aside class="sidebar">
      <h2>待辦系統</h2>

      <nav>
        <RouterLink to="/todos">待辦列表</RouterLink>
        <RouterLink to="/stats">統計資料</RouterLink>
        <RouterLink to="/logs">操作紀錄</RouterLink>
        <RouterLink to="/about">關於系統</RouterLink>
      </nav>
    </aside>

    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  min-height: 100vh;
  background: #eef2ff;
  font-family: Arial, "Microsoft JhengHei", sans-serif;
}

.sidebar {
  width: 220px;
  background: #2f3a5f;
  color: white;
  padding: 30px 20px;
  box-sizing: border-box;
}

.sidebar h2 {
  margin: 0 0 30px;
  text-align: center;
  color: white;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

nav a {
  color: white;
  text-decoration: none;
  padding: 12px 14px;
  border-radius: 8px;
}

nav a:hover,
nav a.router-link-active {
  background: #4f63b6;
}

.main {
  flex: 1;
  padding: 40px;
  box-sizing: border-box;
}
</style>