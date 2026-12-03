import * as services from '../services/emailServices.js';

// Function responsible for controlling the email sending system
export async function emailSend(req, res) {
    try {
        // Gets the body and call the service
        const body = req.body;
        await services.emailSend(body);

        // If there was no error, returns success
        res.status(200).json({ success: true, message: "E-mail successfully sent." });
    } catch (error) { // If there was an error
        // Shows it and returns it with the response
        console.error(`[${error.status}] ${error.message}`);
        res.status(error.status).json({ success: false, message: error.message, extra: error.extra ? [...error.extra] : null });
    }
}