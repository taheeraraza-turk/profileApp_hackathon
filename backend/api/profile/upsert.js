import { withCors } from '../../lib/cors.js'
import { connectDB } from '../../lib/db.js'
import Profile from '../../models/Profile.js'
import { requireAuth } from '../../lib/auth.js'

function slugify(str){
  return String(str || '').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)+/g,'')
}

export default withCors(async (req, res) => {
  const payload = requireAuth(req, res)
  if (!payload) return
  await connectDB(process.env.MONGODB_URI)

  if (req.method !== 'PUT' && req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const data = req.body || {}
  if (data.slug) data.slug = slugify(data.slug)

  const profile = await Profile.findOneAndUpdate(
    { userId: payload.id },
    { userId: payload.id, ...data },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  )

  // ensure slug uniqueness (if duplicate error thrown by Mongo it will surface)
  res.json({ profile })
})
