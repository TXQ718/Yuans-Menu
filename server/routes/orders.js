const express = require('express')
const { requireAuth } = require('../auth')
const db = require('../db')

const router = express.Router()


// GET /api/orders — list orders, optional ?status=
router.get('/orders', (req, res) => {
  try {
    const { status } = req.query
    let rows
    if (status) {
      rows = db.prepare(`
        SELECT orders.*, recipes.name as recipe_name, recipes.cover_image
        FROM orders JOIN recipes ON orders.recipe_id = recipes.id
        WHERE orders.status = ? ORDER BY orders.created_at DESC
      `).all(status)
    } else {
      rows = db.prepare(`
        SELECT orders.*, recipes.name as recipe_name, recipes.cover_image
        FROM orders JOIN recipes ON orders.recipe_id = recipes.id
        ORDER BY orders.created_at DESC
      `).all()
    }
    res.json({ orders: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// POST /api/orders — create order
router.post('/orders', (req, res) => {
  try {
    const { recipe_id, requester_name, message } = req.body
    if (!recipe_id) return res.status(400).json({ error: '请选择要点的食谱' })

    const recipe = db.prepare('SELECT id FROM recipes WHERE id = ?').get(recipe_id)
    if (!recipe) return res.status(404).json({ error: '食谱不存在' })

    const result = db.prepare(`
      INSERT INTO orders (recipe_id, requester_name, message) VALUES (?, ?, ?)
    `).run(recipe_id, requester_name || '宝宝', message || '')
    res.status(201).json({ id: result.lastInsertRowid })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// PATCH /api/orders/:id — update order status
// 'cancelled' can be set by anyone (girlfriend cancelling); other statuses require auth
router.patch('/orders/:id', (req, res, next) => {
  try {
    const { status } = req.body
    if (!status) return res.status(400).json({ error: '请提供订单状态' })

    if (status !== 'cancelled') {
      return requireAuth(req, res, next)
    }

    const existing = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id)
    if (!existing) return res.status(404).json({ error: '订单不存在' })

    db.prepare('UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
      .run(status, req.params.id)
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// DELETE /api/orders/:id — cancel/delete order
router.delete('/orders/:id', (req, res) => {
  try {
    const existing = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id)
    if (!existing) return res.status(404).json({ error: '订单不存在' })

    db.prepare('DELETE FROM orders WHERE id = ?').run(req.params.id)
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
