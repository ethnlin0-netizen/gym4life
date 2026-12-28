import axios from 'axios'
import { API_URL } from '../utils/api'
import type { Exercise } from '../types/Exercise'
import type { Workout } from '../types/Workout'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { X, ChevronRight } from 'lucide-react'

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
            const res = await axios.post(`${API_URL}/workouts/${workoutId}/exercises`,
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
        <div className="relative flex flex-col w-[calc(100%_-_32px)] max-w-[320px] aspect-[8/11] max-h-[85dvh] shrink-0 overflow-y-auto pb-[12px] border border-[#801454] bg-[#170035] [scrollbar-width:thin] [scrollbar-color:#41235C_transparent] lg:block lg:w-[400px] lg:max-w-none lg:h-[550px] lg:aspect-auto lg:max-h-none lg:overflow-visible lg:pb-0" style={{ fontFamily: 'Orbitron' }}>
            {/* Cyan top corners */}
            <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 size-5 border-l-2 border-t-2 border-[#00f5ff]" />
            <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 z-10 size-5 border-r-2 border-t-2 border-[#00f5ff]" />

            {/* Pink-red bottom corners */}
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 z-10 size-5 border-b-2 border-l-2 border-[#ff2d78]" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 z-10 size-5 border-b-2 border-r-2 border-[#ff2d78]" />

            <div className="flex shrink-0 justify-between">
                <h1 className="text-[12px] text-[#75569A] mt-[16px] ml-[16px] lg:text-[16px] lg:mt-[20px] lg:ml-[20px]">{exerciseType.toUpperCase()}</h1>
                <button onClick={onBack} aria-label="Back" className="flex w-[44px] h-[44px] shrink-0 items-center justify-center lg:block lg:w-auto lg:h-auto lg:shrink">
                    <X size={30} className="w-[24px] h-[24px] text-[#D0B1FC] lg:w-[30px] lg:h-[30px] lg:mt-[20px] lg:ml-[240px]" />
                </button>
            </div>
            <p className="shrink-0 mx-[16px] text-[22px] text-[#FFFFFF] break-words font-bold text-shadow-lg text-shadow-[#5D0E49] lg:ml-[20px] lg:mr-0 lg:text-[30px] lg:break-normal">{exercise.name.toUpperCase()}</p>
            <div className="shrink-0 mt-[8px] bg-[#801454]/30 w-full h-[1px] mx-auto lg:mt-[10px] lg:w-[400px]" />
            <div className="relative isolate shrink-0 mt-[12px] mx-[16px] aspect-[9/5] border border-[#00f5ff]/25 bg-[#0a001a] overflow-hidden lg:mt-[15px] lg:ml-[20px] lg:mr-0 lg:w-[360px] lg:h-[200px] lg:aspect-auto">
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
                <p className="absolute bottom-[12px] left-[12px] text-[#02ECF6] text-[10px] lg:bottom-[15px] lg:left-[15px] lg:text-[12px]">FORM PREVIEW</p>
            </div>
            <div className="flex-1 min-h-[64px] mt-[12px] mx-[16px] overflow-y-auto border border-[#3D0A2F] bg-[#0A0019] p-[12px] [scrollbar-width:thin] [scrollbar-color:#41235C_transparent] lg:mt-[15px] lg:ml-[20px] lg:mr-0 lg:w-[360px] lg:h-[160px] lg:overflow-visible lg:p-0">
                <p className="text-[#B2A2CF] text-[11px] leading-relaxed break-words lg:text-[13px] lg:leading-normal lg:mt-[15px] lg:mx-[15px]">{exercise.description}</p>
            </div>
            {workoutId && onExerciseAdded && (
                <button type="button" className="flex shrink-0 items-center min-h-[44px] mt-[8px] mx-[16px] text-left lg:-mt-[25px] lg:ml-[30px] lg:mr-0 lg:min-h-0" onClick={handleAdd}>
                    <span className="text-[#FF2D78] text-[10px] lg:text-[12px]">ADD TO WORKOUT</span>
                    <ChevronRight size={15} className="text-[#FF2D78] ml-[8px] lg:ml-[10px]" />
                </button>
            )}
            {message && <p role="alert" className="shrink-0 mx-[16px] mt-[8px] text-[11px] text-[#FF2D78] lg:mx-0 lg:mt-0 lg:text-[16px]">{message}</p>}
        </div>
    )
}

export default ExerciseCard



