import Exercise from '../models/Exercise.js'

const isValidId = id => typeof id === 'string' && /^[a-f\d]{24}$/i.test(id)

//GET /api/exercises - for the search and browse exercise list
export const searchExercises = async (req, res) => {
    try {
        const allExercises = await Exercise.find() //array of all exercises from database
        res.status(200).json(allExercises) //sends the array to frontend
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
    //frontend handles search filtering
}

export const getExercise = async (req, res) => {
    try {
        const { id } = req.params
        if (!isValidId(id)) {
            return res.status(400).json({ message: 'Invalid exercise ID' })
        }
        const thisExercise = await Exercise.findById(id)
        if(!thisExercise) {
            return res.status(404).json({ message: 'Exercise not found'})
        }
        res.status(200).json(thisExercise)
    } catch(error) {
        res.status(500).json({ message: error.message })
    }
}

export default { searchExercises, getExercise }
