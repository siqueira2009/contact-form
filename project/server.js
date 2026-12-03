import express from 'express';
import { validate } from 'deep-email-validator';
import path from 'path';
import { fileURLToPath } from 'url';
import * as nodemailer from 'nodemailer';

import { verifyRecaptcha } from './src/utils/recaptcha.js';
import './src/utils/envConfig.js';

// Variables
const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Native middlewares
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contactForm.html'));
});

app.post('/send-email', async (req, res) => {
    const { name, email, subject, message, recaptchaToken } = req.body;

    if (!name || !email || !subject || !message || !recaptchaToken) return res.status(400).json({ success: false, message: "Missing required fields."})

    const isRecaptchaValid = await verifyRecaptcha(recaptchaToken);
    if (!isRecaptchaValid) return res.status(400).json({
        success: false,
        message: 'reCAPTCHA validation has failed. Try again, please.'
    })

    const validationResult = await validate({ email, validateSMTP: false });

    if (!validationResult.valid) return res.status(400).json({
        success: false,
        message: "The used e-mail is not valid. Try another.",
        reason: validationResult.reason
    });

    // Email sending logic
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });

    const mailOptions = {
        from: email,
        to: process.env.EMAIL_TO,
        subject: subject,
        text: message
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error(`Error while sending e-mail: ${error}`);

            return res.status(500).json({
                success: false,
                message: "Error while sending e-mail."
        });
        } else return res.status(200).json({
            success: true,
            message: 'E-mail sent successfully.'
        })
    });
});

// Server listening
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server initialized in port ${PORT}`);
});