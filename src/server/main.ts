import express from 'express'
import cron from 'node-cron'
import path from 'node:path'
import config from './config.ts'
import { formatCookie, login, updateEnv } from './cron.ts'

const app = express()
app.use(express.json())

app.post('/set_cookie', async (req, res) => {
  const { code, cookie } = req.body
  const task = cron.getTasks().get('refreshProjects')

  if (!task || !code || code != process.env.REFRESH_PROJECTS_CODE) {
    res.json({
      success: false,
      error: 'invalid_code',
    })
    return
  }

  updateEnv({
    REFRESH_PROJECTS_CODE: undefined,
    REFRESH_PROJECTS_COOKIE: cookie,
  })

  if (await login(config.refreshProjects!.baseUrl, formatCookie(cookie))) {
    task.execute()

    res.json({
      success: true,
    })
  } else {
    res.json({
      success: false,
      error: 'invalid_cookie',
    })
  }
})

const start = async () => {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve('./dist/client')))

    app.use((req, res, next) => {
      if (req.method !== 'GET') return next()
      res.sendFile(path.resolve('./dist/client/index.html'))
    })
  } else {
    const { createServer } = await import('vite')

    const vite = await createServer({
      server: {
        middlewareMode: true,
      },
    })

    app.use(vite.middlewares)
  }

  app.listen(config.port, () =>
    console.log(`Server is listening on port ${config.port}...`),
  )
}

start()
