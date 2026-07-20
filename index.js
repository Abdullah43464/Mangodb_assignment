import express from 'express'
import dotenv from 'dotenv'
import { userRouter } from './router/userRouter.js'

dotenv.config()
const app = express()

const PORT = process.env.PORT || 8000

app.get('/', (req, res) => {
    res.send('hello world')
})


app.use()







app.listen(port, (req, res) => {
    console.log(`backend is running on ${PORT}`)
})