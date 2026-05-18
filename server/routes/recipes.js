const express = require('express')
const multer = require('multer')
const path = require('path')
const { v4: uuidv4 } = require('uuid')
const { requireAuth } = require('../auth')
const db = require('../db')

const router = express.Router()

// Protect write operations
router.post('/recipes', requireAuth)
router.put('/recipes/:id', requireAuth)
router.delete('/recipes/:id', requireAuth)

const storage = multer.diskStorage({
  destination: path.join(__dirname, '..', 'uploads'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    cb(null, `${Date.now()}-${uuidv4().slice(0, 8)}${ext}`)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif/
    const ext = allowed.test(path.extname(file.originalname).toLowerCase())
    const mime = allowed.test(file.mimetype)
    cb(null, ext && mime)
  }
})

// GET /api/recipes — list all, optional ?tag= filter
router.get('/recipes', (req, res) => {
  try {
    const { tag } = req.query
    let rows
    if (tag) {
      rows = db.prepare('SELECT * FROM recipes WHERE tags LIKE ? ORDER BY created_at DESC').all(`%${tag}%`)
    } else {
      rows = db.prepare('SELECT * FROM recipes ORDER BY created_at DESC').all()
    }
    const recipes = rows.map(r => ({
      ...r,
      ingredients: JSON.parse(r.ingredients),
      steps: JSON.parse(r.steps),
      tags: JSON.parse(r.tags)
    }))
    res.json({ recipes })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET /api/recipes/:id — single recipe
router.get('/recipes/:id', (req, res) => {
  try {
    const row = db.prepare('SELECT * FROM recipes WHERE id = ?').get(req.params.id)
    if (!row) return res.status(404).json({ error: '食谱不存在' })
    const recipe = {
      ...row,
      ingredients: JSON.parse(row.ingredients),
      steps: JSON.parse(row.steps),
      tags: JSON.parse(row.tags)
    }
    res.json({ recipe })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// POST /api/recipes — create recipe
router.post('/recipes', upload.single('cover_image'), (req, res) => {
  try {
    const { name, description, ingredients, steps, notes, tags } = req.body
    const cover_image = req.file ? req.file.filename : ''
    const result = db.prepare(`
      INSERT INTO recipes (name, cover_image, description, ingredients, steps, notes, tags)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(name, description || '', ingredients || '[]', steps || '[]', notes || '', tags || '[]')
    res.status(201).json({ id: result.lastInsertRowid })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// PUT /api/recipes/:id — update recipe
router.put('/recipes/:id', upload.single('cover_image'), (req, res) => {
  try {
    const existing = db.prepare('SELECT * FROM recipes WHERE id = ?').get(req.params.id)
    if (!existing) return res.status(404).json({ error: '食谱不存在' })

    const { name, description, ingredients, steps, notes, tags } = req.body
    const cover_image = req.file ? req.file.filename : existing.cover_image

    db.prepare(`
      UPDATE recipes SET name=?, cover_image=?, description=?, ingredients=?, steps=?, notes=?, tags=?
      WHERE id=?
    `).run(
      name || existing.name,
      cover_image,
      description !== undefined ? description : existing.description,
      ingredients || existing.ingredients,
      steps || existing.steps,
      notes !== undefined ? notes : existing.notes,
      tags || existing.tags,
      req.params.id
    )
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// DELETE /api/recipes/:id
router.delete('/recipes/:id', (req, res) => {
  try {
    const existing = db.prepare('SELECT cover_image FROM recipes WHERE id = ?').get(req.params.id)
    if (!existing) return res.status(404).json({ error: '食谱不存在' })

    db.prepare('DELETE FROM recipes WHERE id = ?').run(req.params.id)
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
