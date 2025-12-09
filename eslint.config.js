import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'

// import prettierPlugin from 'eslint-plugin-prettier'

// import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'

import eslintConfigPrettier from 'eslint-config-prettier/flat'

export default defineConfig([
  // {
  //   plugins: {
  //     // 插件名作为键，值为插件模块（通过 import 引入）
  //     prettier: prettierPlugin
  //   },
  //   rules: {
  //     // 使用插件提供的规则（格式：`插件名/规则名`）
  //     'prettier/prettier': 'error'
  //   }
  // },
  eslintPluginPrettierRecommended,
  {
    name: 'app/files-to-lint',
    files: ['**/*.{js,mjs,jsx,vue}']
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ElMessage: 'readonly',
        ElMessageBox: 'readonly',
        ElLoading: 'readonly'
      }
    }
  },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  eslintConfigPrettier,
  {
    rules: {
      // 使用插件提供的规则（格式：`插件名/规则名`）
      'vue/multi-word-component-names': [
        'warn',
        {
          ignores: ['index'] // vue组件名称多单词组成（忽略index.vue）
        }
      ],
      'vue/no-setup-props-destructure': ['off'], // 关闭 props 解构的校验
      // 💡 添加未定义变量错误提示，create-vue@3.6.3 关闭，这里加上是为了支持下一个章节演示。
      'no-undef': 'off'
    }
  }
  // skipFormatting,
])

// // eslint.config.js   ← 直接覆盖你原来的文件
// import vue from 'eslint-plugin-vue'
// import vueJs from '@vue/eslint-config-standard'
// import prettier from 'eslint-config-prettier'
// import pluginPrettier from 'eslint-plugin-prettier'

// export default [
//   ...vue.configs['flat/recommended'],
//   vueJs,
//   prettier,
//   {
//     plugins: {
//       prettier: pluginPrettier
//     },
//     rules: {
//       'prettier/prettier': 'warn',

//       // 你想要的格式（和所有教程里框住的那一坨完全一样）
//       'quotes': ['warn', 'single'],           // 单引号
//       'semi': ['warn', 'never'],              // 无分号
//       'comma-dangle': ['warn', 'never'],      // 不加尾逗号
//       'max-len': ['warn', { code: 80 }],      // 每行最多80字符
//       'trailing-comma': 'none',               // 同上
//       'end-of-line': 'auto',                  // 换行符不限制

//       // Vue 常见关闭
//       'vue/multi-word-component-names': 'off',  // 组件名不强制驼峰
//       'no-console': 'warn',
//       'no-unused-vars': 'warn',
//     }
//   },
//   {
//     files: ['**/*.vue'],
//     rules: {
//       'vue/multi-word-component-names': 'off'  // Index.vue 这种也不报错
//     }
//   }
// ]
