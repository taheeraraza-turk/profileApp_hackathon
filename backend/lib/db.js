import mongoose from 'mongoose'

let cached = global._mongoConnection || null

export async function connectDB(uri){
  if (!uri) throw new Error('MONGODB_URI is not set')
  if (cached) return cached
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 })
  cached = mongoose
  global._mongoConnection = cached
  return cached
}
