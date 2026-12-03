import { validate } from 'deep-email-validator';
import { verifyRecaptcha } from './recaptcha.js';

// Function that validate the body email send fields
export function emailBody(arr) {
    const valid = arr.every(item => item.trim() != "" && item.trim() != null && item.trim() != undefined);

    if (!valid) return false;
    else return true;
}

// Function that validates the email syntax
export async function emailSyntax(email) {
    const emailValidation = await validate({ email, validateSMTP: false });

    if (emailValidation.valid) return [true];
    else return [false, emailValidation.reason];
}

// Function that validates the reCATPCHA token
export async function recaptcha(token) {
    const recaptchaValidation = await verifyRecaptcha(token);

    if (recaptchaValidation) return true;
    else return false;
}