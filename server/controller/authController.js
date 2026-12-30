import bcrypt from 'bcrypt' //for password hashing
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { sendResetPasswordEmail } from '../utils/emailService.js'
import { randomBytes, createHash } from 'node:crypto'

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)

const isValidText = (value, maxLength) => typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength

const getPasswordError = password => {
    if (typeof password !== 'string' || password.length < 8) return 'Password must be at least 8 characters long'
    if (Buffer.byteLength(password, 'utf8') > 72) return 'Password must be no more than 72 bytes (some characters use more than one byte)'
    if (!/[A-Z]/.test(password)) return 'Password must contain a capital letter'
    if (!/[0-9]/.test(password)) return 'Password must contain a number'
    return null
}

export const register = async (req, res) => {
    try {
        if (!isObject(req.body)) {
            return res.status(400).json({ message: 'Request body must be an object' })
        }
        const { firstName, lastName, email, login, password } = req.body; //pulls user's info out of req.body

        if (!isValidText(firstName, 100)) {
            return res.status(400).json({ message: 'First name must be between 1 and 100 characters' })
        }
        if (!isValidText(lastName, 100)) {
            return res.status(400).json({ message: 'Last name must be between 1 and 100 characters' })
        }
        if (!isValidText(email, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.status(400).json({ message: 'Enter a valid email address of up to 254 characters' })
        }
        if (!isValidText(login, 100)) {
            return res.status(400).json({ message: 'Username must be between 1 and 100 characters' })
        }
        const passwordError = getPasswordError(password)
        if (passwordError) {
            return res.status(400).json({ message: passwordError })
        }

        // Email identifies the account; usernames are display names and can be shared.
        const normalizedEmail = email.trim().toLowerCase()
        const userExists = await User.findOne({ email: normalizedEmail }).collation({ locale: 'en', strength: 2 });
        if(userExists) {
            return res.status(400).json({ message: 'An account with this email already exists' });
            //return makes it exit early so it does not continue the registration
        }

        //hash password with bcrypt
        const hashedPassword = await bcrypt.hash(password, 10);

        //create and save new user to MongoDB
        const newUser = await User.create({
            //when the key and variable name are the same you don't have to write it out like firstName: firstName
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: normalizedEmail,
            login,
            password: hashedPassword
        });

        //generate a jwt with the new user's id
        const token = jwt.sign({ id: newUser.id, tokenVersion: newUser.tokenVersion ?? 0 }, process.env.JWT_SECRET, { expiresIn: '7d' });
        //sends token back to frontend
        res.status(201).json({ token, user: { id: newUser._id, login: newUser.login }});
    } catch(error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'An account with this email already exists' })
        }
        console.error('Registration failed:', error)
        res.status(500).json({ message: 'Unable to create your account. Please try again later.' });
    }
}

export const login = async (req, res) => {
    try {
        if (!isObject(req.body)) {
            return res.status(400).json({ message: 'Request body must be an object' })
        }
        const { email, password, staySignedIn = false } = req.body;
        if (typeof staySignedIn !== 'boolean') {
            return res.status(400).json({ message: 'Stay signed in must be true or false' })
        }
        if (!isValidText(email, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.status(400).json({ message: 'Enter a valid email address' })
        }
        // Check size and type without applying signup rules to existing accounts.
        if (typeof password !== 'string' || password.length === 0 || Buffer.byteLength(password, 'utf8') > 1024) {
            return res.status(400).json({ message: 'Password must be nonempty text of up to 1024 bytes' })
        }
        // Match email without changing how existing usernames are displayed.
        const normalizedEmail = email.trim().toLowerCase()
        const user = await User.findOne({ email: normalizedEmail }).collation({ locale: 'en', strength: 2 });
        if(!user) {
            return res.status(400).json({ message: 'Incorrect email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) {
            return res.status(400).json({ message: 'Incorrect email or password' });
        }

        //they match, so generate a jwt and send it back
        const token = jwt.sign({ id: user._id, tokenVersion: user.tokenVersion ?? 0 }, process.env.JWT_SECRET, {expiresIn: staySignedIn ? '30d' : '4h'});
        res.status(200).json({ token, user: { id: user._id, login: user.login }})
    } catch(error) {
        console.error('Login failed:', error)
        res.status(500).json({ message: 'Unable to sign in. Please try again later.' });
    }
}

export const passwordReset = async (req, res) => {
    try {
        const { token } = req.params
        if (typeof token !== 'string' || !/^[a-f\d]{64}$/i.test(token)) {
            return res.status(400).json({ message: 'This reset link is invalid or has expired. Please request a new one.' })
        }
        if (!isObject(req.body)) {
            return res.status(400).json({ message: 'Request body must be an object' })
        }
        const { password } = req.body
        const passwordError = getPasswordError(password)
        if (passwordError) {
            return res.status(400).json({ message: passwordError })
        }

        const tokenHash = createHash('sha256').update(token).digest('hex')
        const filter = { resetPasswordToken: tokenHash, resetPasswordExpires: { $gt: new Date() } }
        const user = await User.findOne(filter)
        if (!user) {
            return res.status(400).json({ message: 'This reset link is invalid or has expired. Please request a new one.' })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        // Recheck expiry and consume the token in the same update, including simultaneous requests.
        const updatedUser = await User.findOneAndUpdate({
            _id: user._id,
            resetPasswordToken: tokenHash,
            resetPasswordExpires: { $gt: new Date() }
        }, {
            $set: { password: hashedPassword },
            $unset: { resetPasswordToken: '', resetPasswordExpires: '' },
            $inc: { tokenVersion: 1 }
        })
        if (!updatedUser) {
            return res.status(400).json({ message: 'This reset link is invalid or has expired. Please request a new one.' })
        }

        res.status(200).json({ message: 'Your password has been reset. Sign in with your new password.' })
    } catch (error) {
        console.error('Password reset failed:', error)
        res.status(500).json({ message: 'Unable to reset your password. Please try again later.' })
    }
}

export const forgotPassword = async (req, res) => {
    try {
        if (!isObject(req.body)) {
            return res.status(400).json({ message: 'Request body must be an object' })
        }
        const { email } = req.body
        if (!isValidText(email, 254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.status(400).json({ message: 'Enter a valid email address' })
        }

        const normalizedEmail = email.trim().toLowerCase()
        const user = await User.findOne({ email: normalizedEmail }).collation({ locale: 'en', strength: 2 })
        // Reply before sending so email delivery time does not reveal whether an account exists.
        res.status(200).json({ message: 'If an account exists for that email, you will receive a password reset link.' })
        if (!user) return

        const token = randomBytes(32).toString('hex')
        user.resetPasswordToken = createHash('sha256').update(token).digest('hex')
        user.resetPasswordExpires = new Date(Date.now() + 3600000)
        await user.save()

        await sendResetPasswordEmail(user.email, token)
    } catch (error) {
        console.error('Password reset request failed:', error)
        if (!res.headersSent) {
            res.status(500).json({ message: 'Unable to request a reset link. Please try again later.' })
        }
    }
}

export default { register, login, passwordReset, forgotPassword }
