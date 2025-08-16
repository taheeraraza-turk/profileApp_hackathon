import { withCors } from '../../lib/cors.js'
import { connectDB } from '../../lib/db.js'
import User from '../../models/User.js'
import { requireAuth } from '../../lib/auth.js'

export default withCors(async (req, res) => {
  await connectDB(process.env.MONGODB_URI)
  const payload = requireAuth(req, res)
  if (!payload) return
  const me = await User.findById(payload.id).select('name email')
  res.json({ user: me })
})
