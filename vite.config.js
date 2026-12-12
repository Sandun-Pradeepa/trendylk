import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function attachAnalyzeCoverMiddleware(server, env) {
  server.middlewares.use('/api/analyze-cover', (req, res) => {
    if (env.GEMINI_API_KEY) {
      process.env.GEMINI_API_KEY = env.GEMINI_API_KEY
    }

    const sendJson = (code, payload) => {
      if (res.writableEnded) return
      res.statusCode = code
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify(payload))
    }

    const chunks = []
    req.on('error', (err) => {
      sendJson(400, { error: err.message || 'Request stream error' })
    })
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
          sendJson(res.statusCode || 200, payload)
        },
      }

      try {
        const { default: handler } = await import('./api/analyze-cover.js')
        await handler(req, wrappedRes)
        if (!res.writableEnded) {
          sendJson(res.statusCode || 500, { error: 'Empty response from API handler' })
        }
      } catch (err) {
        sendJson(500, { error: err.message || 'Local API handler error' })
      }
    })
  })
}

function localApiPlugin(env) {
  return {
    name: 'local-api-analyze-cover',
    configureServer(server) {
      attachAnalyzeCoverMiddleware(server, env)
    },
    configurePreviewServer(server) {
      attachAnalyzeCoverMiddleware(server, env)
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
