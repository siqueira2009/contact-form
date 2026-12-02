import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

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

// Server listening
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Server initialized in port ${PORT}`);
});