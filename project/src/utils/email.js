import nodemailer from 'nodemailer';

// Funtion that sends the e-mail
export async function sendMail(email, subject, message) {
    // Creates the transporter
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });

    // Defines the e-mail options
    const mailOptions = {
        from: email,
        to: process.env.EMAIL_TO,
        subject,
        text: message
    };

    // Sends the e-mail using the transporter
    try {
        await transporter.sendMail(mailOptions);
        return [true];
    } catch (error) {
        return [false, error];
    }
}