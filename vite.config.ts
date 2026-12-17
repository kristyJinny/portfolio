import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// PORTFOLIO_DATA: 다른 데이터 파일로 바꿔 끼울 때 (비공개 레포에서 제출용/개인용 빌드)
// BASE_PATH: GitHub Pages 하위 경로. <아이디>.github.io 레포면 '/'
const dataFile =
  process.env.PORTFOLIO_DATA ?? fileURLToPath(new URL('./src/data/projects.ts', import.meta.url))

export default defineConfig({
  base: process.env.BASE_PATH ?? '/portfolio/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@data': dataFile, '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
