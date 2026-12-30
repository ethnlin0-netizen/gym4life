import { useState } from 'react'
import axios from 'axios'
import { API_URL } from '../utils/api'

interface ForgotPasswordProps {
    onBackToLogin: () => void
}

function ForgotPassword({ onBackToLogin }: ForgotPasswordProps) {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [messageType, setMessageType] = useState<'success' | 'error'>('error')
    const [isSending, setIsSending] = useState(false)

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        if (isSending) return
        setMessage('')

        if (!email.trim()) {
            setMessage('Please enter your email address')
            setMessageType('error')
            return
        }

        setIsSending(true)
        try {
            const response = await axios.post(`${API_URL}/auth/forgot-password`, { email: email.trim() })
            setMessage(response.data.message)
            setMessageType('success')
        } catch (error) {
            setMessage(axios.isAxiosError(error) ? error.response?.data?.message || 'Unable to request a reset link. Please try again later.' : 'Unable to request a reset link. Please try again later.')
            setMessageType('error')
        } finally {
            setIsSending(false)
        }
    }
    return (
        <div>
            <h3 className="mb-[10px] text-[24px] text-[#D59BFF]">Forgot password?</h3>
            <p className="mb-[16px] text-[14px] text-[#EAD8F4]">Enter your account email to request a password reset link.</p>
            <form onSubmit={handleSubmit} className="grid gap-[10px]">
                <input
                    type="email"
                    aria-label="Email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    maxLength={254}
                    className="min-w-0 w-full rounded-[9px] border border-transparent bg-[#37083E] px-[14px] py-[11px] text-[14px] text-white placeholder:text-[#EAD8F4] focus:border-[#00BFFF] focus:outline-1 focus:outline-[#00BFFF]"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                
                <button type="submit" disabled={isSending} className="mt-[2px] min-h-[44px] cursor-pointer rounded-full bg-[#4C0871] px-[16px] py-[8px] text-[22px] font-bold text-white transition-colors hover:bg-[#650F8D] disabled:opacity-50">
                    {isSending ? 'Requesting...' : 'Send Reset Link'}
                </button>
            </form>
            {message && <p role="status" className={`mt-[12px] text-[14px] ${messageType === 'success' ? 'text-green-400' : 'text-[#FF9DC1]'}`}>{message}</p>}
            <button type="button" onClick={onBackToLogin} className="mt-[12px] min-h-[44px] cursor-pointer text-[14px] text-[#D6BBE9] underline underline-offset-4">Back to login</button>
        </div>
    )
}

export default ForgotPassword
