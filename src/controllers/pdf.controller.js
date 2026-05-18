const path = require('path');
const fs = require('fs');
const pdfGenerator = require('../services/pdfGenerator');
const pdfSigner = require('../services/pdfSigner');
const { ensureDirectoryExists } = require('../utils/file.utils');

exports.generateAndSignPdf = async (req, res) => {
    try {
        const { title, userName, details } = req.body;

        // Ensure output directory exists
        const outputDir = path.join(__dirname, '../../output');
        ensureDirectoryExists(outputDir);

        // 1. Generate PDF (returns Buffer)
        // This generated PDF includes the ByteRange placeholder required for the digital signature
        const pdfBuffer = await pdfGenerator.createPdf({
            title: title || 'Digitally Signed Document',
            userName: userName || 'John Doe',
            details: details || 'This is a sample document that will be digitally signed.'
        });

        // 2. Sign the PDF using PFX certificate
        let signedPdfBuffer;
        try {
            signedPdfBuffer = await pdfSigner.signPdf(pdfBuffer);
        } catch (signError) {
            console.error('Error signing PDF:', signError);
            return res.status(500).json({
                success: false,
                message: 'Failed to sign the PDF. Ensure cert/certificate.pfx exists and PFX_PASSWORD in .env is correct.',
                error: signError.message
            });
        }

        // 3. Save the signed PDF to the output folder
        const outputPath = path.join(outputDir, `signed_${Date.now()}.pdf`);
        fs.writeFileSync(outputPath, signedPdfBuffer);

        // 4. Return the signed PDF back to the client as a downloadable file
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="signed_document.pdf"`);
        res.send(signedPdfBuffer);

    } catch (error) {
        console.error('Error in generating and signing PDF:', error);
        res.status(500).json({
            success: false,
            message: 'An unexpected error occurred while processing your request.',
            error: error.message
        });
    }
};
