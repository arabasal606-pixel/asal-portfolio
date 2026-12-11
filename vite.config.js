import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// base نسبی است تا سایت هم روی github.io/repo/ کار کند و هم روی دامنه‌ی ریشه،
// و با عوض شدن نام مخزن یا حساب هیچ مسیری نشکند. در صورت نیاز با VITE_BASE قابل تغییر است.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    base: env.VITE_BASE || './',
    plugins: [react()],
  }
})
