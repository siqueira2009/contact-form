import express from 'express';
import * as controllers from '../controllers/emailControllers.js';

const router = express.Router();

router.post('/send', controllers.emailSend);

export default router;