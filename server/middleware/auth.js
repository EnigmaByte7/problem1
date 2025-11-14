const jwt = require('jsonwebtoken')

async function authMiddleware(req, res, next) {
    const header = req.headers['authorization']
    if(!header) return res.status(400).json({message: 'invalid auth'})
    
    const part = header.split(' ')
    const token = part[1]
    if(!token) return res.status(400).send('missing token')
    const ok =  jwt.verify(token , 'my-secret-key')
    if(!ok) return res.status(400).send('missing token')

    next()
}

module.exports = authMiddleware