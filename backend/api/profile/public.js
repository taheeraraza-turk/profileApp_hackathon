import { withCors } from '../../lib/cors.js'
import { connectDB } from '../../lib/db.js'
import Profile from '../../models/Profile.js'

export default withCors(async (req, res) => {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' })
  await connectDB(process.env.MONGODB_URI)
  const { slug } = req.query || {}
  if (!slug) return res.status(400).json({ error: 'Missing slug' })
  const profile = await Profile.findOne({ slug })
  if (!profile) return res.status(404).json({ error: 'Not found' })
  res.json({ profile })
})
