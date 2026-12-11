import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function localApiPlugin(env) {
  return {
    name: 'local-api-analyze-cover',
    configureServer(server) {
      server.middlewares.use('/api/analyze-cover', (req, res) => {
        if (!process.env.GEMINI_API_KEY && env.GEMINI_API_KEY) {
          process.env.GEMINI_API_KEY = env.GEMINI_API_KEY
        }

        const chunks = []
        req.on('data', (chunk) => chunks.push(chunk))
        req.on('end', async () => {
          try {
            const raw = Buffer.concat(chunks).toString('utf8')
            req.body = raw ? JSON.parse(raw) : {}
          } catch {
            req.body = {}
          }

          const wrappedRes = {
            status(code) {
              res.statusCode = code
              return wrappedRes
            },
            json(payload) {
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(payload))
            },
          }

          try {
            const { default: handler } = await import('./api/analyze-cover.js')
            await handler(req, wrappedRes)
          } catch (err) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: err.message || 'Local API handler error' }))
          }
        })
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    plugins: [react(), localApiPlugin(env)],
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
  }
})
