import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { API_URL } from '../utils/api'
import { useAuth } from '../context/AuthContext.tsx'
import { Eye, EyeOff } from 'lucide-react'

const inputStyle = 'min-w-0 w-full rounded-[9px] border border-transparent bg-[#37083E] px-[14px] py-[11px] text-[14px] text-white placeholder:text-[#EAD8F4] focus:border-[#00BFFF] focus:outline-1 focus:outline-[#00BFFF]'

interface LoginProps {
    onForgotPassword: () => void
}

function Login({ onForgotPassword }: LoginProps) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [staySignedIn, setStaySignedIn] = useState(false)
    const [message, setMessage] = useState('')
    const navigate = useNavigate()
    const auth = useAuth()

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()

        try {
            const response = await axios.post(`${API_URL}/auth/login`, {
                email,
                password,
                staySignedIn
            })

            auth?.login(response.data.token, response.data.user.id, response.data.user.login)
            navigate('/dashboard')

        } catch(error) {
            setMessage(axios.isAxiosError(error) ? error.response?.data?.message || 'Server error, please try again' : 'Server error, please try again')
            setEmail('')
            setPassword('')
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit} className="grid gap-[10px]">
                <input
                    type="email"
                    aria-label="Email"
                    placeholder="Email"
                    autoComplete="username"
                    className={inputStyle}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <div className="relative col-span-full">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        aria-label="Password"
                        placeholder="Password"
                        autoComplete="current-password"
                        className={`${inputStyle} pr-[48px]`}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                     <button
                        type="button"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        aria-pressed={showPassword}
                        onClick={() => setShowPassword(current => !current)}
                        className="absolute right-[2px] top-1/2 flex size-[44px] -translate-y-1/2 items-center justify-center text-[#D6BBE9]"
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>
                <label className="col-span-full flex min-h-[44px] cursor-pointer items-center gap-[8px] text-[14px] text-[#EAD8F4]">
                    <input
                        type="checkbox"
                        checked={staySignedIn}
                        onChange={(e) => setStaySignedIn(e.target.checked)}
                        className="size-[16px] accent-[#00BFFF]"
                    />
                    <span>Stay signed in for 30 days</span>
                </label>
                <button type="submit" className="col-span-full mt-[2px] cursor-pointer rounded-full bg-[#4C0871] px-[16px] py-[8px] text-[22px] font-bold text-white transition-colors hover:bg-[#650F8D] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#00BFFF]">Login</button>
                <div className="mb-3 text-center">
                    <button 
                    type="button"
                    onClick={onForgotPassword}
                    className="cursor-pointer"
                    style={{ color: '#fbf2c0', fontSize: '0.85rem' }}
                    >
                      Forgot password?
                    </button>
                </div>
            </form>
            {message && <p role="alert" className="mt-[12px] text-[14px] text-[#FF9DC1]">{message}</p>}
        </div>
    )
}

export default Login
