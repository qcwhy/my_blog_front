<!-- <template>
  <el-container>
    <el-aside>热门</el-aside>
    <el-main>主体</el-main>
    <el-aside>待定</el-aside>
  </el-container>
</template> -->
<template>
  <div class="square-page">
    <!-- 三列布局 -->
    <div class="layout">
      <!-- 左侧：热门 -->
      <div class="left sticky">
        <h3 class="title">🔥 热门话题</h3>

        <div
          class="topic-card"
          v-for="(item, i) in 6"
          :key="i"
        >
          # 话题示例 {{ i + 1 }}
        </div>
      </div>

      <!-- 中间：动态流 -->
      <div class="center scroll-area">
        <h3 class="title">✨ 广场动态</h3>

        <div
          class="post-card"
          v-for="(item, i) in 5"
          :key="i"
        >
          <div class="post-header">
            <el-avatar size="small"></el-avatar>
            <span class="username">用户 {{ i + 1 }}</span>
          </div>
          <div class="post-content">
            这是广场的一条示例动态内容，仅展示静态布局。你可以在这里看到用户发布的内容、图片或链接等。
          </div>
          <div class="post-footer">
            <div class="btn">👍 赞</div>
            <div class="btn">💬 评论</div>
            <div class="btn">🔗 转发</div>
          </div>
        </div>
      </div>

      <!-- 右侧：推荐用户 -->
      <div class="right sticky">
        <h3 class="title">🌟 推荐作者</h3>

        <div
          class="user-card"
          v-for="(item, i) in 5"
          :key="i"
        >
          <el-avatar></el-avatar>
          <div class="info">
            <div class="name">作者 {{ i + 1 }}</div>
            <div class="desc">专注分享技术与生活。</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.square-page {
  width: 100%;
  padding: 20px;
  animation: fadeIn 0.5s ease;
}

.top-nav {
  background: white;
  padding: 10px 20px;
  margin-bottom: 20px;
  border-radius: 8px;
}

.layout {
  display: grid;
  grid-template-columns: 240px 1fr 260px;
  gap: 20px;
}

/* 公共标题 */
.title {
  margin-bottom: 12px;
  font-weight: bold;
  font-size: 18px;
}

/* 左侧话题卡 */
.topic-card {
  background: white;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.topic-card:hover {
  transform: translateX(4px);
}

/* 中间动态卡片 */
.post-card {
  background: white;
  padding: 15px;
  border-radius: 12px;
  margin-bottom: 18px;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.05);
  animation: fadeUp 0.5s ease;
  transition: transform 0.2s ease;
}
.post-card:hover {
  transform: translateY(-3px);
}

.post-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}
.username {
  font-weight: bold;
}

.post-content {
  margin: 10px 0;
  line-height: 1.6;
}

.post-footer {
  display: flex;
  gap: 20px;
  margin-top: 10px;
}
.btn {
  cursor: pointer;
  opacity: 0.7;
  transition: 0.2s;
}
.btn:hover {
  opacity: 1;
}

/* 右侧推荐作者 */
.user-card {
  background: white;
  padding: 12px;
  border-radius: 12px;
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.user-card:hover {
  background: #f6f6f6;
  transform: translateY(-2px);
}
.info .name {
  font-weight: bold;
}
.info .desc {
  font-size: 13px;
  color: gray;
}

/* 动画 */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.layout {
  display: grid;
  grid-template-columns: 250px 1fr 260px;
  gap: 20px;

  /* 让三栏整体高度 = 视口高度 */
  height: calc(100vh - 80px); /* 根据你的顶部导航高度调整 */
}

/* 左右固定在屏幕 */
.sticky {
  position: sticky;
  top: 20px; /* 距离顶部 20px，可调 */
  height: fit-content;
}

/* 中间内容可滚动 */
.scroll-area {
  overflow-y: auto;
  padding-right: 10px;
}
</style>
