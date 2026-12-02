// Funcion that validates the reCAPTCHA
export async function verifyRecaptcha(token) {
    // Gets the secret from the .env
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    if (!recaptchaSecret) throw new Error('No reCAPTCHA key found in the server.');

    // Makes the request and validates it
    const recaptchaUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${recaptchaSecret}&response=${token}`

    const response = await fetch(recaptchaUrl, { method: 'POST' });
    const result = await response.json();

    return result.success;
}