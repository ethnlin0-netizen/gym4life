const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const sendResetPasswordEmail = async (email, token) => {
    const resetLink = `https://groupstudyhub.xyz/reset-password/${token}`

    await sgMail.send({
        to: email,
        from: 'ethnlin0@gmail.com',
        subject: 'Reset Your Password',
        html: `
            <h2>Password Reset Request</h2>
            <p>Click the link below to reset your password:</p>
            <a href="${resetLink}">${resetLink}</a>
            <p>This link expires in 1 hour.</p>
        `
    })
}

module.exports = { sendResetPasswordEmail }