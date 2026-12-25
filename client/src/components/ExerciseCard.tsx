import axios from 'axios'
import type { Exercise } from '../types/Exercise'
import type { Workout } from '../types/Workout'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { X, ChevronRight } from 'lucide-react'

interface SetInput{
    weight: number
    reps: number
}

interface ExerciseCardProps{
    exercise: Exercise
    workoutId?: string
    onExerciseAdded?: (updatedWorkout: Workout) => void
    exerciseType: string
    onBack: () => void
}

function ExerciseCard({ exercise, workoutId, onExerciseAdded, exerciseType, onBack }: ExerciseCardProps) {
    const [message, setMessage] = useState('')
    const auth = useAuth()

    async function handleAdd() {
        if(!workoutId || !onExerciseAdded) return
        try{
            const res = await axios.post(`http://localhost:5000/api/workouts/${workoutId}/exercises`,
                { exerciseId: exercise._id, sets: [] },
                { headers: { Authorization: `Bearer ${auth?.token}` }}
            )
            onExerciseAdded(res.data)
            onBack()
        } catch(error: any) {
            setMessage(error.response?.data?.message || 'Server error, please try again')
        }
    }

    return (
        <div className="w-[400px] h-[550px] border border-[#801454] bg-[#170035]" style={{ fontFamily: 'Orbitron' }}>
            <div className="flex justify-between">
                <h1 className="text-[16px] text-[#75569A] mt-[20px] ml-[20px]">{exerciseType.toUpperCase()}</h1>
                <button onClick={onBack} aria-label="Back">
                    <X size={30} className="text-[#D0B1FC] mt-[20px] ml-[240px]" />
                </button>
            </div>
            <p className="text-[30px] text-[#FFFFFF] ml-[20px] font-bold text-shadow-lg text-shadow-[#5D0E49]">{exercise.name.toUpperCase()}</p>
            <div className="mt-[10px] bg-[#801454]/30 w-[400px] h-[1px] mx-auto" />
            <div className="relative isolate mt-[15px] ml-[20px] border border-[#00f5ff]/25 bg-[#0a001a] w-[360px] h-[200px] overflow-hidden">
                <img
                    src={exercise.image}
                    alt={`${exercise.name} demonstration`}
                    className="w-full h-full object-cover object-center opacity-[0.85] mix-blend-luminosity" 
                />

                {/*Neon Tint*/}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,45,120,0.25)_0%,rgba(0,245,255,0.10)_50%,rgba(120,0,200,0.25)_100%)] mix-blend-screen"
                />
                
                {/* Scanlines */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_2px,rgba(0,0,0,0.15)_2px,rgba(0,0,0,0.15)_4px)]"
                />
                
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0A0019] via-transparent to-transparent" />
                <p className="absolute bottom-[15px] left-[15px] text-[#02ECF6] text-[12px]">FORM PREVIEW</p>
            </div>
            <div className="mt-[15px] ml-[20px] border border-[#3D0A2F] bg-[#0A0019] w-[360px] h-[160px]">
                                <p className="text-[#B2A2CF] text-[13px] mt-[15px] ml-[15px] mr-[15px]">{exercise.description}</p>
            </div>
            {workoutId && onExerciseAdded && (
                <div className="mt-[10px] ml-[20px] flex" onClick={handleAdd}>
                    <p className="text-[#FF2D78] text-[12px]">ADD TO WORKOUT</p>
                    <ChevronRight size={15} className="text-[#FF2D78] ml-[10px]" />
                </div>
            )}
            {message && <p>{message}</p>}   
        </div>
    )
}

export default ExerciseCard



