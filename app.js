import 'dotenv/config'
import express, { json } from 'express'
import cors from 'cors'
import router from './routes/producto.js'
import conectarDB from './config/db.js'

const app = express()

conectarDB()

app.use(json())
app.use(cors())
app.use('/api/productos', router)

export default app