import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { Eye, EyeOff } from 'lucide-react'
import { API_URL } from '../utils/api'
import { useAuth } from '../context/AuthContext'

const inputStyle = 'min-w-0 w-full rounded-[9px] border border-transparent bg-[#37083E] px-[14px] py-[11px] text-[14px] text-white placeholder:text-[#EAD8F4] focus:border-[#00BFFF] focus:outline-1 focus:outline-[#00BFFF]'

function ResetPasswordPage() {
    const { token } = useParams()
    const auth = useAuth()
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [message, setMessage] = useState('')
    const [isSaving, setIsSaving] = useState(false)
    const [isReset, setIsReset] = useState(false)
    const validToken = typeof token === 'string' && /^[a-f\d]{64}$/i.test(token)

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        if (isSaving || isReset || !validToken) return
        setMessage('')
        if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
            setMessage('Use at least 8 characters, including a capital letter and a number.')
            return
        }
        if (new TextEncoder().encode(password).length > 72) {
            setMessage('Password must be no more than 72 bytes (some characters use more than one byte).')
            return
        }
        if (password !== confirmPassword) {
            setMessage('Passwords must match.')
            return
        }

        setIsSaving(true)
        try {
            const response = await axios.post(`${API_URL}/auth/reset-password/${token}`, { password })
            auth?.logout()
            setPassword('')
            setConfirmPassword('')
            setMessage(response.data.message)
            setIsReset(true)
        } catch (error) {
            setMessage(axios.isAxiosError(error) ? error.response?.data?.message || 'Unable to reset your password. Please try again later.' : 'Unable to reset your password. Please try again later.')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <main className="flex min-h-dvh items-center justify-center bg-linear-to-br from-[#100A23] to-[#351066] p-[24px] text-white" style={{ fontFamily: 'Oswald, sans-serif' }}>
            <section className="w-full max-w-[470px] rounded-[16px] bg-[#13051E] p-[26px]">
                <Link to="/" className="text-[24px] font-bold">GYM4LIFE</Link>
                <h1 className="mt-[20px] mb-[12px] text-[36px] font-bold text-[#D59BFF]">Reset your password</h1>
                {!validToken ? (
                    <p role="alert" className="text-[#FF9DC1]">This reset link is invalid. Please request a new one.</p>
                ) : !isReset && (
                    <form onSubmit={handleSubmit} className="grid gap-[12px]">
                        <p className="text-[14px] text-[#EAD8F4]">Use at least 8 characters, including a capital letter and a number.</p>
                        <div className="relative">
                            <input type={showPassword ? 'text' : 'password'} aria-label="New password" placeholder="New password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputStyle} pr-[48px]`} />
                            <button type="button" aria-label={showPassword ? 'Hide passwords' : 'Show passwords'} aria-pressed={showPassword} onClick={() => setShowPassword(current => !current)} className="absolute right-[2px] top-1/2 flex size-[44px] -translate-y-1/2 items-center justify-center text-[#D6BBE9]">
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <input type={showPassword ? 'text' : 'password'} aria-label="Confirm new password" placeholder="Confirm new password" autoComplete="new-password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputStyle} />
                        <button type="submit" disabled={isSaving} className="min-h-[44px] cursor-pointer rounded-full bg-[#4C0871] px-[16px] py-[8px] text-[22px] font-bold hover:bg-[#650F8D] disabled:opacity-50">{isSaving ? 'Saving...' : 'Reset Password'}</button>
                    </form>
                )}
                {message && <p role="status" className={`mt-[14px] text-[14px] ${isReset ? 'text-green-400' : 'text-[#FF9DC1]'}`}>{message}</p>}
                <Link to="/" state={{ tab: isReset ? 'login' : 'forgot-password' }} replace className="mt-[16px] inline-flex min-h-[44px] items-center text-[#D6BBE9] underline underline-offset-4">{isReset ? 'Back to login' : 'Request a new link'}</Link>
            </section>
        </main>
    )
}

export default ResetPasswordPage
