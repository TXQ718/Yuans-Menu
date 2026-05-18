const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')

const { login } = require('./auth')
const recipesRouter = require('./routes/recipes')
const ordersRouter = require('./routes/orders')

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.post('/api/auth/login', login)
app.use('/api', recipesRouter)
app.use('/api', ordersRouter)

// Serve Vue build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')))
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`🍳 Yuans-Menu server running on http://localhost:${PORT}`)
})
