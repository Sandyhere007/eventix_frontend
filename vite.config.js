import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), 'API_URL')

    return {
        plugins: [react()],
        define: {
            'import.meta.env.API_URL': JSON.stringify(env.API_URL || ''),
        },
    }
})
