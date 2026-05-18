const express = require('express');
const router = express.Router();
const pdfController = require('../controllers/pdf.controller');

// Route to generate and digitally sign a PDF
// POST /api/generate-pdf
router.post('/generate-pdf', pdfController.generateAndSignPdf);

module.exports = router;
