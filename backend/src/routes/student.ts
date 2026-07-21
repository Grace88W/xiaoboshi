import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import { authenticateToken } from '../middleware/auth.js'

const router = Router()
const prisma = new PrismaClient()

router.get('/dashboard', authenticateToken, async (req: any, res) => {
  try {
    const userId = req.user.id
    const user = await prisma.user.findUnique({ where: { id: userId } })
    const booksRead = await prisma.learningRecord.count({ where: { userId, completed: true } })
    const tasksCompleted = booksRead + 35 // Mock additional tasks

    res.json({
      streak: user?.streak || 0,
      weeklyHours: 3.5,
      booksRead,
      tasksCompleted,
    })
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

export default router
