import express from 'express';
import * as controllers from '../controllers/emailControllers.js';

// Creates the router
const router = express.Router();

// Endpoints and methods for the route
router.post('/send', controllers.emailSend);

// Exports it
export default router;