import Workout from '../models/Workout.js'
import Exercise from '../models/Exercise.js'
import User from '../models/User.js'

const isValidId = id => typeof id === 'string' && /^[a-f\d]{24}$/i.test(id)

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)

// An empty array is allowed before sets are entered, or when all sets are removed.
const isValidSets = sets => Array.isArray(sets) && sets.length <= 50 && sets.every(set =>
    isObject(set) &&
    Number.isFinite(set.weight) && set.weight >= 0 &&
    Number.isSafeInteger(set.reps) && set.reps >= 1
)

export const createWorkout = async (req, res) => {
    try {
        if (!isObject(req.body)) {
            return res.status(400).json({ message: 'Request body must be an object' })
        }
        const { name } = req.body

        if (typeof name !== 'string') {
            return res.status(400).json({
                message: 'Workout name must be text'
            })
        }

        if (name.trim().length === 0 || name.trim().length > 100) {
            return res.status(400).json({
                message: 'Workout name must be between 1 and 100 characters'
            })
        }

        const existingActive = await Workout.findOne({ user: req.user.id, status: 'active' })
        if (existingActive) {
            return res.status(409).json({ message: 'You already have an active workout' })
        }
        const newWorkout = await Workout.create({
            user: req.user.id,
            name: name.trim()
            //status and date have defaults so they don't need to be passed
            //exercise is an empty array by default and comments is an empty string
        })
        const user = await User.findById(req.user.id)
        user.workouts.push(newWorkout._id)
        await user.save()
        res.status(201).json(newWorkout)
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

export const getAllWorkouts = async (req, res) => {
    try {
        //only return workouts for the logged in user
        const allWorkouts = await Workout.find({ user: req.user.id }).sort({ date: -1 })
        return res.status(200).json(allWorkouts)
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

export const getActiveWorkout = async (req, res) => {
    try {
        const activeWorkout = await Workout.findOne({ user: req.user.id, status: 'active' }).populate('exercises.exercise')
        return res.status(200).json(activeWorkout)
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

export const getThisWorkout = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ message: 'Invalid workout ID' })
        }
        const thisWorkout = await Workout.findById(req.params.id).populate('exercises.exercise')
        if(!thisWorkout) {
            return res.status(404).json({ message: 'Workout not found' })
        }
        if(thisWorkout.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' })
        }
        res.status(200).json(thisWorkout)
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

export const addExercise = async (req, res) => {
    try {
        const { id } = req.params
        if (!isValidId(id)) {
            return res.status(400).json({ message: 'Invalid workout ID' })
        }
        if (!isObject(req.body)) {
            return res.status(400).json({ message: 'Request body must be an object' })
        }
        const { exerciseId, sets = [] } = req.body
        if (!isValidId(exerciseId)) {
            return res.status(400).json({ message: 'Invalid exercise ID' })
        }
        if (!isValidSets(sets)) {
            return res.status(400).json({
                message: 'Sets must be an array of up to 50 sets, each with a weight of 0 or more and whole reps of at least 1'
            })
        }
        //follows the reference to the actual exercise object to access muscles targeted, name, description
        const thisWorkout = await Workout.findById(id).populate('exercises.exercise') //
        if(!thisWorkout) {
            return res.status(404).json({ message: 'Workout not found' })
        }
        if(thisWorkout.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' })
        }
        if (thisWorkout.status === 'completed') {
            return res.status(403).json({ message: 'Cannot modify a completed workout' })
        }
        if (thisWorkout.exercises.length >= 100) {
            return res.status(400).json({ message: 'A workout can contain up to 100 exercises' })
        }
        const exerciseExists = await Exercise.exists({ _id: exerciseId })
        if (!exerciseExists) {
            return res.status(404).json({ message: 'Exercise not found' })
        }
        // Only save the set fields this endpoint accepts.
        const validatedSets = sets.map(set => ({ weight: set.weight, reps: set.reps }))
        thisWorkout.exercises.push({ exercise: exerciseId, sets: validatedSets })
        await thisWorkout.save()
        await thisWorkout.populate('exercises.exercise')
        res.status(201).json(thisWorkout)
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

export const editExercise = async (req, res) => {
    try {
        const { id, exerciseId } = req.params
        if (!isValidId(id)) {
            return res.status(400).json({ message: 'Invalid workout ID' })
        }
        if (!isValidId(exerciseId)) {
            return res.status(400).json({ message: 'Invalid workout exercise ID' })
        }
        if (!isObject(req.body)) {
            return res.status(400).json({ message: 'Request body must be an object' })
        }
        const { sets } = req.body
        if (!isValidSets(sets)) {
            return res.status(400).json({
                message: 'Sets must be an array of up to 50 sets, each with a weight of 0 or more and whole reps of at least 1'
            })
        }
        const thisWorkout = await Workout.findById(id) //populate unnecessary for editing
        if(!thisWorkout) {
            return res.status(404).json({ message: 'Workout not found ' })
        }
        if(thisWorkout.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' })
        }
        if (thisWorkout.status === 'completed') {
            return res.status(403).json({ message: 'Cannot modify a completed workout' })
        }
        const thisExercise = thisWorkout.exercises.id(exerciseId) //this was correct!
        if(!thisExercise) {
            return res.status(404).json({ message: 'Exercise not found' })
        }
        thisExercise.sets = sets.map(set => ({ weight: set.weight, reps: set.reps }))
        await thisWorkout.save()
        await thisWorkout.populate('exercises.exercise')
        res.status(200).json(thisWorkout)
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

export const deleteExercise = async (req, res) => {
    try {
        const { id, exerciseId } = req.params
        if (!isValidId(id)) {
            return res.status(400).json({ message: 'Invalid workout ID' })
        }
        if (!isValidId(exerciseId)) {
            return res.status(400).json({ message: 'Invalid workout exercise ID' })
        }
        const thisWorkout = await Workout.findById(id)
        if(!thisWorkout) {
            return res.status(404).json({ message: 'Workout not found ' })
        }
        if(thisWorkout.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' })
        }
        if (thisWorkout.status === 'completed') {
            return res.status(403).json({ message: 'Cannot modify a completed workout' })
        }
        const thisExercise = thisWorkout.exercises.id(exerciseId)
        if(!thisExercise) {
            return res.status(404).json({ message: 'Exercise not found' })
        }
        thisWorkout.exercises.pull(exerciseId)
        await thisWorkout.save()
        res.status(200).json(thisWorkout)   
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

export const deleteWorkout = async (req, res) => {
    try {
        const { id } = req.params
        if (!isValidId(id)) {
            return res.status(400).json({ message: 'Invalid workout ID' })
        }
        const thisWorkout = await Workout.findById(id)
        if(!thisWorkout) {
            return res.status(404).json({ message: 'Workout not found' })
        }
        if(thisWorkout.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' })
        }
        await thisWorkout.deleteOne()
        const user = await User.findById(req.user.id)
        user.workouts.pull(id)
        await user.save()
        res.status(200).json({ message: 'Workout successfully deleted '})
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

//save workout, change name, add notes, end workout
export const editWorkout = async (req, res) => {
    try{
        const { id } = req.params
        if (!isValidId(id)) {
            return res.status(400).json({ message: 'Invalid workout ID' })
        }
        if (!isObject(req.body)) {
            return res.status(400).json({ message: 'Request body must be an object' })
        }
        const { name, status, notes } = req.body
        if (name === undefined && status === undefined && notes === undefined) {
            return res.status(400).json({ message: 'Provide a workout name, status, or notes to update' })
        }

        if (name !== undefined) {
            if (
                typeof name !== 'string' ||
                name.trim().length === 0 ||
                name.trim().length > 100
            ) {
                return res.status(400).json({
                    message: 'Workout name must be between 1 and 100 characters'
                })
            }
        }

        if (notes !== undefined) {
            if (
                !Array.isArray(notes) ||
                notes.length > 100 ||
                !notes.every(note =>
                    typeof note === 'string' && note.length <= 1000
                )
            ) {
                return res.status(400).json({
                    message: 'Notes must be an array of text, with up to 100 notes of 1000 characters each'
                })
            }
        }

        if (status !== undefined) {
            if (!['active', 'completed'].includes(status)) {
                return res.status(400).json({
                    message: 'Workout status must be active or completed'
                })
            }
        }

        const thisWorkout = await Workout.findById(id)
        if(!thisWorkout) {
            return res.status(404).json({ message: 'Workout not found' })
        }
        if(thisWorkout.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized' })
        }
        if(thisWorkout.status === 'completed' && status && status !== 'completed') {
            return res.status(400).json({ message: 'A completed workout cannot be restarted' })
        }
        // Record the finish time once, so later notes or repeated requests don't change duration.
        if(status === 'completed' && thisWorkout.status !== 'completed') {
            thisWorkout.completedAt = new Date()
        }
        if (name !== undefined) thisWorkout.name = name.trim()
        if (status !== undefined) thisWorkout.status = status
        if (notes !== undefined) thisWorkout.notes = notes
        await thisWorkout.save()
        res.status(200).json(thisWorkout)
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

export default { createWorkout, getAllWorkouts, getActiveWorkout, getThisWorkout, addExercise, editExercise, deleteExercise, deleteWorkout, editWorkout }
