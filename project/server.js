import express from 'express';
import { validate } from 'deep-email-validator';
import path from 'path';
import { fileURLToPath } from 'url';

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

    const validationResult = await validate(email);

    if (!validationResult.valid) return res.status(400).json({
        success: false,
        message: "The used e-mail is not valid. Try another.",
        reason: validationResult.reason
    });

    // Email sending logic

    res.status(200).json({
        success: true,
        message: 'E-mail sent successfully.'
    })
});

// Server listening
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server initialized in port ${PORT}`);
});