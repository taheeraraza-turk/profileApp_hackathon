import jwt from 'jsonwebtoken'

export function requireAuth(req, res){
  const hdr = req.headers.authorization || ''
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null
  if (!token) { res.status(401).json({ error: 'No token provided' }); return null }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    return payload // { id }
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' })
    return null
  }
}
