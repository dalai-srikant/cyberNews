require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const { seed } = require('./db/seed')
const { pool } = require('./db')
const newsRoutes = require('./routes/news')
const authRoutes = require('./routes/auth')

const app = express()
const PORT = process.env.PORT || 4000

app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true,
}))
app.use(morgan('combined'))
app.use(express.json())

// Health check
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'healthy', db: 'connected', timestamp: new Date().toISOString() })
  } catch {
    res.status(503).json({ status: 'unhealthy', db: 'disconnected' })
  }
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/news', newsRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.path} not found` })
})

// Error handler
app.use((err, req, res, next) => {
  console.error('[error]', err)
  res.status(500).json({ error: 'Internal server error' })
})

async function start() {
  let retries = 10
  while (retries > 0) {
    try {
      await pool.query('SELECT 1')
      console.log('[db] Connected to PostgreSQL')
      break
    } catch (err) {
      retries--
      console.log(`[db] Waiting for database... (${retries} retries left)`)
      await new Promise((r) => setTimeout(r, 3000))
    }
  }

  if (retries === 0) {
    console.error('[db] Failed to connect to database after 10 attempts')
    process.exit(1)
  }

  await seed()

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[server] CyberNews backend running on port ${PORT}`)
  })
}

start()
