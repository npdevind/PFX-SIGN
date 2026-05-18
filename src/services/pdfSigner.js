const fs = require('fs');
const path = require('path');
const signpdf = require('node-signpdf').default;
const { plainAddPlaceholder } = require('node-signpdf/dist/helpers');

/**
 * Adds a cryptographic signature placeholder to the PDF Buffer,
 * then signs the PDF using a .PFX certificate.
 * 
 * @param {Buffer} pdfBuffer - The raw PDF buffer from PDFKit
 * @returns {Promise<Buffer>} - The signed PDF buffer
 */
exports.signPdf = async (pdfBuffer) => {
    // 1. Load the PFX certificate
    const certPath = path.join(__dirname, '../../cert/certificate.pfx');
    
    if (!fs.existsSync(certPath)) {
        throw new Error('Certificate file not found. Please place your certificate.pfx in the /cert directory.');
    }

    const p12Buffer = fs.readFileSync(certPath);
    const password = process.env.PFX_PASSWORD;

    if (!password) {
        throw new Error('PFX_PASSWORD is not set in the .env file.');
    }

    // 2. Add signature placeholder to the PDF buffer
    // This injects the ByteRange array necessary for Adobe Reader to recognize the signature
    const pdfWithPlaceholder = plainAddPlaceholder({
        pdfBuffer,
        reason: 'Digitally signed through Node.js API',
        signatureLength: 8192, // Size limit for the RSA 2048 signature
    });

    // 3. Cryptographically sign the PDF using node-signpdf
    const signedPdf = signpdf.sign(
        pdfWithPlaceholder,
        p12Buffer,
        {
            passphrase: password,
        }
    );

    return signedPdf;
};
