import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { PrismaClient } from '@prisma/client'
import authRoutes from './routes/auth.js'
import bookRoutes from './routes/books.js'
import studentRoutes from './routes/student.js'

dotenv.config()

const app = express()
const prisma = new PrismaClient()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/books', bookRoutes)
app.use('/api/v1/student', studentRoutes)

// Composition endpoint (mock)
app.post('/api/v1/composition/submit', async (req, res) => {
  const { content } = req.body
  res.json({ id: 1, wordCount: content.length, submittedAt: new Date() })
})

// Reading endpoint (mock)
app.post('/api/v1/reading/:bookId/start', (req, res) => {
  res.json({ message: 'Reading started', recordId: 1 })
})

app.post('/api/v1/reading/:bookId/complete', (req, res) => {
  res.json({ message: 'Reading completed' })
})

app.get('/api/v1/reading/progress', (req, res) => {
  res.json({ booksRead: 12, totalTime: 350 })
})

app.get('/health', (req, res) => {
  res.json({ status: 'OK' })
})

app.get('/api/v1/test', (req, res) => {
  res.json({ message: '小博士华文 API is running!' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📚 XiaoBoshi Chinese Learning App Backend`)
})

process.on('SIGINT', async () => {
  await prisma.$disconnect()
  process.exit(0)
})
