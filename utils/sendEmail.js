const transporter = require("../config/mail")

const sendEmail = async ({ to, subject, text }) => {
    return transporter.sendMail({
        from: process.env.SMTP_USER,
        to,
        subject,
        text
    })
}

module.exports = sendEmail
