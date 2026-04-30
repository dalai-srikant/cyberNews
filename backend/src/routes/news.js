const express = require('express')
const { query } = require('../db')

const router = express.Router()

const mapArticle = (row) => ({
  id: row.id,
  title: row.title,
  slug: row.slug,
  excerpt: row.excerpt,
  content: row.content,
  category: row.category,
  severity: row.severity,
  author: row.author,
  authorRole: row.author_role,
  tags: row.tags,
  featured: row.featured,
  views: row.views,
  readTime: row.read_time,
  date: row.published_at,
})

// GET /api/news - list articles with optional filters
router.get('/', async (req, res) => {
  try {
    const { category, severity, limit = 20, offset = 0 } = req.query

    let sql = 'SELECT * FROM articles WHERE 1=1'
    const params = []

    if (category && category !== 'All') {
      params.push(category)
      sql += ` AND category = $${params.length}`
    }

    if (severity) {
      params.push(severity)
      sql += ` AND severity = $${params.length}`
    }

    sql += ' ORDER BY featured DESC, published_at DESC'

    params.push(parseInt(limit))
    sql += ` LIMIT $${params.length}`

    params.push(parseInt(offset))
    sql += ` OFFSET $${params.length}`

    const { rows } = await query(sql, params)
    res.json(rows.map(mapArticle))
  } catch (err) {
    console.error('[/api/news] Error:', err.message)
    res.status(500).json({ error: 'Failed to fetch articles' })
  }
})

// GET /api/news/:slug - get single article
router.get('/:slug', async (req, res) => {
  try {
    const { rows } = await query('SELECT * FROM articles WHERE slug = $1', [req.params.slug])

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Article not found' })
    }

    // Increment view count
    await query('UPDATE articles SET views = views + 1 WHERE slug = $1', [req.params.slug])

    res.json(mapArticle(rows[0]))
  } catch (err) {
    console.error('[/api/news/:slug] Error:', err.message)
    res.status(500).json({ error: 'Failed to fetch article' })
  }
})

// GET /api/news/category/stats - category breakdown
router.get('/meta/stats', async (req, res) => {
  try {
    const { rows } = await query(`
      SELECT
        category,
        COUNT(*) as count,
        SUM(views) as total_views,
        MAX(published_at) as latest
      FROM articles
      GROUP BY category
      ORDER BY count DESC
    `)
    res.json(rows)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' })
  }
})

module.exports = router
