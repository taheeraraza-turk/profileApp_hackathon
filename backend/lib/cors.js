export function withCors(handler){
  return async (req, res) => {
    const origin = process.env.FRONTEND_ORIGIN || '*'
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
    if (req.method === 'OPTIONS') return res.status(200).end()
    return handler(req, res)
  }
}
