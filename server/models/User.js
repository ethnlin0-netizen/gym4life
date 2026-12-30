import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    email: {type: String, required: true, trim: true, lowercase: true},
    login: {type: String, required: true},
    password: {type: String, required: true},
    tokenVersion: {type: Number, default: 0},
    date: {type: Date, default: Date.now()},
    workouts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Workout' }],
    resetPasswordToken: String,
    resetPasswordExpires: Date,
    });

// Also covers existing emails that were saved with capital letters.
userSchema.index({ email: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } })

export default mongoose.model('User', userSchema)
