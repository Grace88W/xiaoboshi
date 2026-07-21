import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

router.get('/', async (req, res) => {
  try {
    const { gradeLevel, category } = req.query
    const books = await prisma.book.findMany({
      where: {
        ...(gradeLevel && { gradeLevel: parseInt(gradeLevel as string) }),
        ...(category && { category: category as string }),
      },
      take: 50,
    })
    res.json({ books })
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const book = await prisma.book.findUnique({
      where: { id: parseInt(req.params.id) },
    })
    res.json(book)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

export default router
