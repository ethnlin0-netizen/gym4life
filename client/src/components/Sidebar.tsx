import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { House, Dumbbell, Calendar, ChartNoAxesColumnIncreasing } from 'lucide-react'

interface SidebarProps {
    activeTab: string
    onTabChange: (tab: string) => void
}

function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    const auth = useAuth()
    const navigate = useNavigate()
    // the same JSX as now, with setActiveTab(...) replaced by onTabChange(...)
    return (
            <div className="fixed bottom-0 left-0 z-40 w-full border-t border-[#41235C] bg-[#12061F] lg:static lg:w-1/5 lg:bg-gradient-to-b lg:from-[#32003C]/40 lg:from-[50%] lg:to-[#8700A2]/40 lg:pt-10">
                <h1 className="hidden lg:block text-[40px] text-white text-center" style={{ fontFamily: 'Oswald' }}>GYM4LIFE</h1>
            <div className="hidden lg:block w-4/5 max-w-[230px] h-[2px] mx-auto bg-gradient-to-r from-[#FFFFFF] from-[50%] to-[#999999]" />
            <nav className="grid grid-cols-4 items-center min-h-[64px] lg:flex lg:flex-col lg:gap-y-4" > 
                <button
                    aria-pressed={activeTab === 'home'}
                    className="flex flex-col items-center justify-center gap-[4px] py-[8px] lg:py-0 text-white text-[12px] lg:text-[36px] aria-pressed:text-[#02ECF6]"
                    style={{ fontFamily: 'Oswald' }}
                    onClick={() => onTabChange('home')}
                >
                    <House size={22} aria-hidden="true" className="lg:hidden" />
                    <span>Home</span>
                </button>

                <button
                    aria-pressed={activeTab === 'exercises'}
                    className="flex flex-col items-center justify-center gap-[4px] py-[8px] lg:py-0 text-white text-[12px] lg:text-[36px] aria-pressed:text-[#02ECF6]"
                    style={{ fontFamily: 'Oswald' }}
                    onClick={() => onTabChange('exercises')}
                >
                    <Dumbbell size={22} aria-hidden="true" className="lg:hidden" />
                    <span>Exercises</span>
                </button>

                <button
                    aria-pressed={activeTab === 'history'}
                    className="flex flex-col items-center justify-center gap-[4px] py-[8px] lg:py-0 text-white text-[12px] lg:text-[36px] aria-pressed:text-[#02ECF6]"
                    style={{ fontFamily: 'Oswald' }}
                    onClick={() => onTabChange('history')}
                >
                    <Calendar size={22} aria-hidden="true" className="lg:hidden" />
                    <span>History</span>
                </button>

                <button
                    aria-pressed={activeTab === 'progress'}
                    className="flex flex-col items-center justify-center gap-[4px] py-[8px] lg:py-0 text-white text-[12px] lg:text-[36px] aria-pressed:text-[#02ECF6]"
                    style={{ fontFamily: 'Oswald' }}
                    onClick={() => onTabChange('progress')}
                >
                    <ChartNoAxesColumnIncreasing size={22} aria-hidden="true" className="lg:hidden" />
                    <span>Progress</span>
                </button>
               
                {/*<p className="text-center text-[#7A7575] text-[28px]" style={{ fontFamily: 'Oswald' }}>Account</p>*/}
                {/*<button className="text-white text-[36px]" style={{ fontFamily: 'Oswald' }} onClick={() => onTabChange('settings')}>Settings</button>*/}
                <button className="hidden lg:block text-white lg:text-[36px]" style={{ fontFamily: 'Oswald' }} onClick={() => {
                    auth?.logout()
                    navigate('/')
                }}>Log Out
                </button>
            </nav>
        </div>
    )
}

export default Sidebar
