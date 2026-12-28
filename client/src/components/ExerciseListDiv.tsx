//this will be the interface that pops up on the screen when the user clicks add exercise
//it should have a search and scroll bar that they can use to find exercises
//right now, my idea is to have text only information while scrolling
//but when they click it'll expand into the full exercise card
//subsequently, exercise card will need to be its own component
//for the body highlighter, i want one diagram on the workout page that lights up as the user adds exercises
//this may potentially require the addition of a musclestargeted field in the workout model
import { useEffect, useState } from 'react'
import type { Workout } from '../types/Workout'
import type { Exercise } from '../types/Exercise'
import ExerciseCard from './ExerciseCard'
import axios from 'axios'
import { API_URL } from '../utils/api'
import { X, Search, ChevronRight } from 'lucide-react'

interface ExerciseListDivProps{
    workoutId: string
    onExerciseAdded: (updatedWorkout: Workout) => void
    onClose: () => void
}

function ExerciseListDiv({ workoutId, onExerciseAdded, onClose }: ExerciseListDivProps) {
    const [allExercises, setAllExercises] = useState<Exercise[]>([])
    const [searchText, setSearchText] = useState('')
    const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
    const [activeTab, setActiveTab] = useState<string>('All')
    const [showExerciseCard, setShowExerciseCard] = useState(false)
    const [message, setMessage] = useState('')
    const categoryMap: Record<string, string[]> = {
        Chest: ['chest'],
        Back: ['trapezius', 'upper-back', 'lower-back'],
        Legs: ['quadriceps', 'hamstring', 'calves', 'gluteal', 'adductors', 'abductors'],
        Shoulders: ['deltoids'],
        Arms: ['biceps', 'triceps', 'forearm'],
        Core: ['abs', 'obliques'],
    }

    function getCategoryForExercise(exericse: Exercise): string {
        const entry = Object.entries(categoryMap).find(([_, muscles]) =>
            muscles.some(m => exericse.musclesWorked.includes(m))
        )
        return entry ? entry[0] : 'Other'
    }

    useEffect(() => {
        async function fetchExercises() {
            try {
                const res = await axios.get<Exercise[]>(`${API_URL}/exercises`)
                setAllExercises([...res.data].sort((a, b) => a.name.localeCompare(b.name)))
            } catch {
                setMessage('Could not load exercises')
            }
        }
        fetchExercises()
    }, [])

    const filteredExercises = allExercises.filter(exercise => {
        const matchesSearch = exercise.name.toLowerCase().includes(searchText.toLowerCase())
        const matchesCategory = activeTab == 'All' || categoryMap[activeTab]?.some(m => exercise.musclesWorked.includes(m))
        return matchesSearch && matchesCategory
    })

    const categories = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core']

    return (
        <div className="flex flex-col w-[calc(100%-24px)] max-w-[750px] h-[700px] max-h-[85dvh] p-[16px] lg:p-0 bg-[#12061F] border border-[#41235C] rounded-[12px]" style={{ fontFamily: 'Oswald' }}>
            {message && <p role="alert" className="px-[20px] pt-[15px] text-[#FF2D78]">{message}</p>}
            <div className="flex shrink-0 justify-between lg:justify-start">
                <h1 className="text-[20px] lg:text-[40px] text-[#F3C47E] ml-0 lg:ml-[30px] mt-[15px]">Add Exercise</h1>
                <button onClick={onClose} aria-label="Exit">
                    <X size={40} className="text-[#D0B1FC] mt-[20px] ml-0 lg:ml-[475px]" />
                </button>
            </div>
            <p className="shrink-0 text-[14px] lg:text-[20px] text-[#D0B1FC] lg:ml-[30px]">Search for an exercise or browse by category.</p>
            <div className="flex w-full lg:w-[690px] h-[50px] border border-[#41235C] rounded-[16px] ml-0 lg:ml-[30px] shrink-0 mt-[15px] text-[16px] text-[#D0B1FC]">
                <Search size={20} className="text-[#D0B1FC] mt-[15px] ml-[15px]"/>
                <input
                    className="ml-[5px] min-w-0 flex-1 lg:flex-none lg:w-[630px] focus:outline-none"
                    type="text"
                    placeholder="Search exercises..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
            </div>
            <div className="flex shrink-0 gap-x-[10px] text-[16px] mt-[15px] lg:ml-[30px] overflow-x-auto lg:overflow-x-visible [scrollbar-width:thin] [scrollbar-color:#41235C_transparent]">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveTab(category)}
                        className={activeTab === category ? "shrink-0 border rounded-[20px] w-[90px] h-[40px] border-[#E7AD4E] bg-[#E7AD4E]/10 hover:bg-[#E7AD4E]/15 transition-colors text-[#E7AD4E]" : "shrink-0 border rounded-[20px] w-[90px] h-[40px] border-[#41235C] text-[#D0B1FC] border-[#41235C] hover:bg-[#41235C]/70 transition-colors"}
                    >
                        {category}
                    </button>
                ))}
                {/*<button onClick={() => setActiveTab('Cardio')}>Cardio</button>*/}
            </div>
            <div className="grid flex-1 min-h-0 content-start mt-[15px] gap-y-[10px] lg:max-h-[400px] pb-[16px] lg:pb-0 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:#41235C_transparent]">
                {filteredExercises.map((exercise) => (
                    <div className="
                        bg-[#D0B1FC]/5 ml-0 lg:ml-[30px] border border-[#41235C] 
                        rounded-[12px] w-full lg:w-[660px] min-h-[60px] lg:h-[60px] hover:bg-[#41235C]/10 transition-colors" 
                        key={exercise._id} 
                        onClick={() => {
                            setSelectedExercise(exercise)
                            setShowExerciseCard(true)
                        }}>
                        <div className="flex justify-between">
                            <div className="grid">
                                <p className="ml-[15px] mt-[7px] text-[#FFFFFF] text-[14px]">{exercise.name}</p>
                                <p className="ml-[15px] text-[#D0B1FC] text-[12px]">{getCategoryForExercise(exercise)}</p>
                            </div>
                            <ChevronRight size={25} className="text-[#D0B1FC] ml-auto lg:ml-[450px] shrink-0 mt-[18px]" />
                        </div>
                    </div>
                ))}
            </div>  

            <div
                className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 transition-opacity duration-300 ${
                    showExerciseCard ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={(e) => {
                    if(e.target === e.currentTarget) {
                        setShowExerciseCard(false)
                    }
                }}
            >
                {showExerciseCard && (
                    <ExerciseCard
                        exercise={selectedExercise!}
                        workoutId={workoutId}
                        onExerciseAdded={onExerciseAdded}
                        exerciseType={getCategoryForExercise(selectedExercise!)}
                        onBack={() => setShowExerciseCard(false)}
                    />
                )}
            </div>
        </div>
    )
}

export default ExerciseListDiv
