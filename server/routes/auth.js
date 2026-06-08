import express from 'express'
import { register, login } from '../controllers/authController.js'
import { validate } from '../middleware/validate.js'
import { z } from 'zod'

const router = express.Router()

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
})

router.post('/register', validate(authSchema), register)
router.post('/login', validate(authSchema), login)

export default router