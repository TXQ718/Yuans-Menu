const crypto = require('crypto')

const PASSWORD = process.env.ADMIN_PASSWORD || 'yuansmenu'
const SECRET = crypto.randomBytes(32).toString('hex') // regenerated on each restart
const TOKENS = new Map() // token → expiry

function generateToken() {
  const token = crypto.randomBytes(24).toString('hex')
  TOKENS.set(token, Date.now() + 24 * 3600 * 1000) // 24h expiry
  // Clean expired tokens
  for (const [t, exp] of TOKENS) {
    if (Date.now() > exp) TOKENS.delete(t)
  }
  return token
}

function login(req, res) {
  const { password } = req.body
  if (password === PASSWORD) {
    const token = generateToken()
    return res.json({ token })
  }
  res.status(401).json({ error: '密码错误' })
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : null
  if (token && TOKENS.has(token) && Date.now() < TOKENS.get(token)) {
    return next()
  }
  return res.status(401).json({ error: '请先登录' })
}

module.exports = { login, requireAuth }
