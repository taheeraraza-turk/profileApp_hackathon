import { withCors } from '../../lib/cors.js'
import { connectDB } from '../../lib/db.js'
import Profile from '../../models/Profile.js'
import { requireAuth } from '../../lib/auth.js'

export default withCors(async (req, res) => {
  const payload = requireAuth(req, res)
  if (!payload) return
  await connectDB(process.env.MONGODB_URI)
  const profile = await Profile.findOne({ userId: payload.id })
  res.json({ profile })
})
