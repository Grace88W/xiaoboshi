import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = Router()
const prisma = new PrismaClient()

router.post('/register', async (req, res) => {
  try {
    const { email, username, password, gradeLevel } = req.body
    const passwordHash = await bcryptjs.hash(password, 10)

    const user = await prisma.user.create({
      data: { email, username, passwordHash, gradeLevel },
    })

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret')
    res.json({ token, user: { id: user.id, email, username, gradeLevel } })
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await prisma.user.findUnique({ where: { email } })

    if (!user || !(await bcryptjs.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret')
    res.json({ token, user: { id: user.id, email: user.email, username: user.username, gradeLevel: user.gradeLevel } })
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

export default router
