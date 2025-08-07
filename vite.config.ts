import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import {createSvgIconsPlugin} from 'vite-plugin-svg-icons'
import path from 'node:path'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    createSvgIconsPlugin({
      //指定svg图标目录（绝对路径）
      iconDirs:[path.resolve(process.cwd(),"src/assets/icons")],
      //指定symbolId 格式
      symbolId:"icon-[dir]-[name]",
      //自定义插入位置（可选）
      inject:"body-last"
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server:{
    port:9006,
    host:'0.0.0.0',
    hmr:true,
    proxy:{
      '/api':{
        target:'http://172.16.41.225:9016',
        changeOrigin:true,
        rewrite:(path)=>path.replace(/^\/api/,'')
      }
    }
  }
})
