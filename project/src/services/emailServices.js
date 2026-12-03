import validate from "deep-email-validator";
import nodemailer from "nodemailer";
import { createError } from "../utils/errors.js";
import { verifyRecaptcha } from "../utils/recaptcha.js";

export async function emailSend(body) {
    const { name, email, subject, message, recaptchaToken } = body;

    if (!name || !email || !subject || !message || !recaptchaToken)
        throw createError(400, 'Missing required fields.');

    const recaptchaValidation = await verifyRecaptcha(recaptchaToken);
    if (!recaptchaValidation)
        throw createError(400, 'reCAPTCHA validation has failed. Try again.');

    const emailValidation = await validate({ email, validateSMTP: false });
    if (!emailValidation.valid)
        throw createError(400, "The used e-mail is not valid. Try another.", emailValidation.reason);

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
        subject,
        text: message
    };

    transporter.sendMail(mailOptions, (error, _) => {
        if (error) throw createError(500, 'Error while sending e-mail.');
        else return true;
    });
}