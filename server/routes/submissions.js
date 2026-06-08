// import express from 'express'
// const router = express.Router()

// // placeholder — we'll fill this in next
// router.get('/test', (req, res) => {
//   res.json({ message: 'submissions route working' })
// })

// export default router

import express from 'express'
import { createSubmission, getAllSubmissions, updateStatus } from '../controllers/submissionController.js'
import { protect, adminOnly } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { submitLimiter } from '../middleware/rateLimiter.js'
import { z } from 'zod'

const router = express.Router()

const submissionSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(['frontend', 'fullstack', 'webdev']),
  githubLink: z.string().url(),
//   deployedLink: z.string().url().optional(),
  deployedLink: z.string().url().optional().or(z.literal('')),
  message: z.string().max(500).optional()
})

const statusSchema = z.object({
  status: z.enum(['pending', 'reviewed', 'accepted', 'rejected'])
})

router.post('/', submitLimiter, protect, validate(submissionSchema), createSubmission)
router.get('/', protect, adminOnly, getAllSubmissions)
router.patch('/:id', protect, adminOnly, validate(statusSchema), updateStatus)

export default router