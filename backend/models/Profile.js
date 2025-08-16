import mongoose from 'mongoose'
const ProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true },
  headline: String,
  bio: String,
  avatarUrl: String,
  location: String,
  skills: [String],
  projects: [{
    title: String,
    description: String,
    link: String,
    tags: [String]
  }],
  socials: {
    github: String,
    linkedin: String,
    twitter: String,
    website: String
  },
  slug: { type: String, unique: true, sparse: true }
}, { timestamps: true })

export default mongoose.models.Profile || mongoose.model('Profile', ProfileSchema)
