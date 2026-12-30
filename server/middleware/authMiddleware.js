import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const authMiddleware = async (req, res, next) => {
    //grab the token from request headers
    const token = req.headers.authorization?.split(' ')[1];
    //the '?' makes it so if the token exists, split it and if it doesn't, just return undefined

    //check if the token exists
    if(!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    //verify the token
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded || typeof decoded !== 'object' || typeof decoded.id !== 'string' || !/^[a-f\d]{24}$/i.test(decoded.id)) {
            return res.status(401).json({ message: 'Invalid token' })
        }
        const user = await User.findById(decoded.id).select('tokenVersion')
        if (!user || (decoded.tokenVersion ?? 0) !== (user.tokenVersion ?? 0)) {
            return res.status(401).json({ message: 'Your session has ended. Please sign in again.' })
        }
        //if token is valid, it returns the payload, which is the user id in this case
        req.user = decoded;
        next(); //pass request on to route handler
    } catch(error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ message: 'Invalid token' })
        }
        console.error('Session verification failed:', error)
        return res.status(500).json({ message: 'Unable to verify your session. Please try again later.' })
    }
}

export default authMiddleware
