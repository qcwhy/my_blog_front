<script setup>
import { ref } from 'vue'
const activeIndex = ref('1')
const handleSelect = (key, keyPath) => {
  console.log(key, keyPath)
}
const avatar = ref(
  'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'
)
</script>
<template>
  <el-container>
    <el-header class="header">
      <el-menu
        :default-active="activeIndex"
        class="el-menu-demo"
        mode="horizontal"
        :ellipsis="false"
        @select="handleSelect"
        router
      >
        <el-menu-item>
          <img
            style="width: 50px"
            src="@/assets/logo.png"
            alt="logo"
          />
          <span><h4>My-博客园</h4></span>
        </el-menu-item>
        <el-menu-item index="/layout/home">广场</el-menu-item>
        <el-menu-item index="/layout/myMessage">消息</el-menu-item>
        <el-menu-item index="/layout/publish">发动态</el-menu-item>
        <el-sub-menu>
          <template #title>
            <span class="avatar-box">
              <img
                :src="avatar"
                alt="touxiang"
                class="avatar"
            /></span>
          </template>
          <el-menu-item index="/layout/user">个人中心</el-menu-item>
          <el-menu-item>设置</el-menu-item>
          <el-menu-item>退出登录</el-menu-item>
        </el-sub-menu>
      </el-menu></el-header
    >
    <el-main class="main">
      <router-view></router-view>
    </el-main>
    <el-footer class="footer">footer</el-footer>
  </el-container>
</template>
<style lang="scss" scoped>
html,
body,
#app,
.layout-container {
  height: 100%;
  margin: 0;
}
.header {
  height: 80px;
  background-color: #ffffff;
}
.main {
  height: 750px;
  background-color: #b7c4aa62;
}
.el-menu--horizontal > .el-menu-item:nth-child(1) {
  margin-right: auto;
}
.avatar-box {
  display: flex;
  align-items: center;
}
.avatar {
  width: 35px;
  height: 35px;
  border-radius: 50%;
}
.footer {
  text-align: center;
  background-color: #b7c4aa62;
}
</style>
