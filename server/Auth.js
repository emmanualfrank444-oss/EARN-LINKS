const crypto = require('crypto')
const OWNERS = ['emmanualfrank444@gmail.com', 'emmanuelsopuruchi61@gmail.com']

function sign(email) {
  const exp = Date.now() + 12 * 3600 * 1000
  const body = `${email}|${exp}`
  const sig = crypto.createHmac('sha256', process.env.SESSION_SECRET).update(body).digest('hex')
  return Buffer.from(`${body}|${sig}`).toString('base64url')
}

function verify(token) {
  try {
    const [email, exp, sig] = Buffer.from(token, 'base64url').toString().split('|')
    const good = crypto.createHmac('sha256', process.env.SESSION_SECRET).update(`${email}|${exp}`).digest('hex')
    if (sig !== good || Date.now() > Number(exp)) return null
    return email
  } catch { return null }
}

function requireAuth(req, res, next) {
  const email = verify(req.cookies.session || '')
  if (!email) return res.status(401).json({ error: 'auth' })
  req.email = email
  next()
}

module.exports = { sign, verify, requireAuth, OWNERS }