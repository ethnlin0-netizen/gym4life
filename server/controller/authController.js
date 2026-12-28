import bcrypt from 'bcrypt' //for password hashing
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
//import crypto from 'crypto' //for generating password reset tokens later

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)

const isValidText = (value, maxLength) => typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength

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
        if (typeof password !== 'string' || password.length < 8) {
            return res.status(400).json({ message: 'Password must be at least 8 characters long' })
        }
        // bcrypt only uses the first 72 bytes, so reject longer passwords at registration.
        if (Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({ message: 'Password must be no more than 72 bytes (some characters use more than one byte)' })
        }
        if (!/[A-Z]/.test(password)) {
            return res.status(400).json({ message: 'Password must contain a capital letter' })
        }
        if (!/[0-9]/.test(password)) {
            return res.status(400).json({ message: 'Password must contain a number' })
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
        const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        //sends token back to frontend
        res.status(201).json({ token, user: { id: newUser._id, login: newUser.login }});
    } catch(error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'An account with this email already exists' })
        }
        res.status(500).json({ message: error.message });
    }
}

export const login = async (req, res) => {
    try {
        if (!isObject(req.body)) {
            return res.status(400).json({ message: 'Request body must be an object' })
        }
        const { email, password } = req.body;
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
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {expiresIn: '4h'});
        res.status(200).json({ token, user: { id: user._id, login: user.login }})
    } catch(error) {
        res.status(500).json({ message: error.message });
    }
}

export default { register, login }
