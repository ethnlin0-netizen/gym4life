import express from 'express'
import { register, login, forgotPassword, passwordReset } from '../controller/authController.js'
import { rateLimit } from 'express-rate-limit'

const router = express.Router()

const resetLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { message: 'Too many password reset attempts. Please try again later.' }
})

router.post('/register', register)
router.post('/login', login)
router.post('/forgot-password', resetLimiter, forgotPassword)
router.post('/reset-password/:token', resetLimiter, passwordReset)

export default router
