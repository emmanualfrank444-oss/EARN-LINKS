require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const path = require('path')

const app = express()
app.use(express.json({ limit: '2mb' }))
app.use(cookieParser())
app.use(express.static(path.join(__dirname, '..', 'public')))

app.use('/api', require('./api'))
app.use('/admin/api', require('./admin'))

app.get('/health', (_, res) => res.send('ok'))
app.listen(process.env.PORT || 3000)