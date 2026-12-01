import express from 'express';
import path from 'path';

// Variables
const app = express();
const PORT = process.env.PORT || 3000;

// Native middlewares
app.use(express.static('public'));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    app.sendFile(path.join(__dirname, 'public', 'contactform.html'));
});

// Server listening
app.listen(PORT, () => {
    console.log(`✅ Server initialized in port ${PORT}`);
});