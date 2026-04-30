const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { query } = require('../db')

const router = express.Router()

const JWT_SECRET = process.env.JWT_SECRET || 'cybernews-dev-secret-change-in-production'
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h'

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    const { rows } = await query(
      'SELECT * FROM users WHERE email = $1',
      [email.toLowerCase().trim()]
    )

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const user = rows[0]
    const valid = await bcrypt.compare(password, user.password_hash)

    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    )

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatarInitial: user.name?.[0]?.toUpperCase() || 'A',
      },
    })
  } catch (err) {
    console.error('[/api/auth/login] Error:', err.message)
    res.status(500).json({ error: 'Authentication failed' })
  }
})

// GET /api/auth/me  — verify token and return current user
router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, JWT_SECRET)

    const { rows } = await query(
      'SELECT id, email, name, role FROM users WHERE id = $1',
      [decoded.id]
    )

    if (rows.length === 0) {
      return res.status(401).json({ error: 'User not found' })
    }

    const user = rows[0]
    res.json({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      avatarInitial: user.name?.[0]?.toUpperCase() || 'A',
    })
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' })
  }
})

module.exports = router
