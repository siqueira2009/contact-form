// Imports
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import emailRoutes from './src/routes/emailRoutes.js';
import './src/utils/envConfig.js';

// Variables
const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Native middlewares
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Routes
app.use('/email', emailRoutes);
app.get('/', (_, res) => res.sendFile(path.join(__dirname, 'public', 'contactForm.html')));

// Server listening
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server initialized in port ${PORT}`);
});