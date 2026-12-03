import * as services from '../services/emailServices.js';

export async function emailSend(req, res) {
    try {
        const body = req.body;

        await services.emailSend(body);

        res.status(200).json({ success: true, message: "E-mail successfully sent." });
    } catch (error) {
        console.error(`[${error.status}] There was an error while sending e-mail: ${error.message}.`);
        res.status(error.status).json({ success: false, message: error.message, extra: [...error.extra] });
    }
}