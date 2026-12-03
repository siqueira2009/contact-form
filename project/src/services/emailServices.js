import * as validators from '../utils/validators.js';
import { createError } from "../utils/errors.js";
import { sendMail } from "../utils/email.js";

// Function responsible for sending the e-mail logic
export async function emailSend(body) {
    // Get the data from the body
    const { name, email, subject, message, recaptchaToken } = body;

    // Validations
    if (validators.emailBody([name, email, subject, message, recaptchaToken]) == false)
        throw createError(400, 'Missing required fields.');

    if (await validators.recaptcha(recaptchaToken) == false)
        throw createError(400, 'reCAPTCHA validation has failed. Try again.');

    const [isValid, reason] = await validators.emailSyntax(email);
    if (!isValid)
        throw createError(400, "The used e-mail is not valid. Try another.", reason);

    // Sends the e-mail, using the util function
    const mailResponse = await sendMail(email, subject, message);
    
    if (!mailResponse[0]) throw createError(500, `Error while sending e-mail: ${mailResponse[1]}`)
    else return true;
}