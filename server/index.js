const express = require('express')
const app = express()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cors = require('cors')
app.use(express.json())
app.use(cors())
const db = []
const authMiddleware = require('./middleware/auth')

app.post('/api/register', async (req, res) => {
    const {email, password} = req.body;
    console.log(email, password);

    if(!email || !password) return res.status(400).json({message: 'bad request'})
    const salt = await bcrypt.genSalt(10)
    const hashPass = await bcrypt.hash(password, salt)
    const token = await jwt.sign({email, password}, 'my-secret-key', {expiresIn: '1h'})
    db.push({
        email,
        hashPass
    })
    console.log(db);
    
    
    return res.status(200).json({message : token})
})

app.post('/api/login', async (req, res) => {
    const {email, password} = req.body

    console.log(email, password);
    if(!email || !password) return res.status(400).json({message: 'invalid credentials'})
    
    let user = db.filter((item, index, arr) => (
        item.email === email
    ))

    //User.findOne({email})

    user = db[0]
    if(!user) return res.status(200).json({message: 'User not found'})
    console.log(user);
    
    const ok = await bcrypt.compare(password, user.hashPass)
    if(!ok) return res.status(400).json({message: 'Invalid password'})

    const token = await jwt.sign({email, password}, 'my-secret-key', {expiresIn: '1h'})
    return res.status(200).json({message: token})
})

app.get('/protected', authMiddleware, (req, res) => {
    res.status(200).json({message: 'hello from protected route'})
})

app.listen(8000, () => console.log('server listening on 8000'))