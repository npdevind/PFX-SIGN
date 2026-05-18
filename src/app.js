require('dotenv').config();
const express = require('express');
const pdfRoutes = require('./routes/pdf.routes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON bodies
app.use(express.json());

// API Routes
app.use('/api', pdfRoutes);

// Basic health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'PDF Signer API is running' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Test endpoint available at: POST http://localhost:${PORT}/api/generate-pdf`);
});
