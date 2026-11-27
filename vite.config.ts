import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

// Serves /api/news during `npm run dev` using the same handler Vercel runs in production.
const devApi = (): Plugin => ({
  name: 'dev-api',
  configureServer(server) {
    server.middlewares.use('/api/news', async (req: any, res: any) => {
      const mod = await server.ssrLoadModule('/api/news.ts')
      const r: Response = await mod.GET(new Request('http://localhost' + req.originalUrl))
      res.statusCode = r.status
      r.headers.forEach((v, k) => res.setHeader(k, v))
      res.end(await r.text())
    })
  },
})
export default defineConfig({ plugins: [react(), tailwind(), devApi()] })
