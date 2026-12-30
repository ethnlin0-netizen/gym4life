import { Resend } from 'resend'

export const sendResetPasswordEmail = async (email, token) => {
    if (!process.env.RESEND_API_KEY) {
        throw new Error('RESEND_API_KEY is not configured')
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173'
    const resetLink = new URL(`/reset-password/${encodeURIComponent(token)}`, clientOrigin).href

    const { data, error } = await resend.emails.send({
        from: process.env.RESEND_FROM || 'Gym4Life <noreply@gym4life.xyz>',
        to: [email],
        subject: 'Reset Your Gym4Life Password',
        html: `
            <h2>Password Reset Request</h2>
            <p>Click the link below to reset your password:</p>
            <a href="${resetLink}">Reset password</a>
            <p>This link expires in 1 hour.</p>
            <p>If you did not request this, you can ignore this email.</p>
        `,
        text: `Reset your Gym4Life password: ${resetLink}\nThis link expires in 1 hour. If you did not request this, you can ignore this email.`
    })

    if (error) {
        throw new Error(`Resend email failed: ${error.message}`)
    }

    return data
}
