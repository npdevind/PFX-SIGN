const PDFDocument = require('pdfkit');

/**
 * Generates a PDF as a Buffer containing a visual signature placeholder box.
 * @param {Object} data - Contains title, userName, and details for the PDF.
 * @returns {Promise<Buffer>}
 */
exports.createPdf = (data) => {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument({
                size: 'A4',
                margin: 50,
                info: {
                    Title: data.title,
                    Author: 'PDF Signer System',
                }
            });

            const buffers = [];
            // Stream the document into a buffer
            doc.on('data', buffers.push.bind(buffers));
            doc.on('end', () => {
                const pdfData = Buffer.concat(buffers);
                resolve(pdfData);
            });
            doc.on('error', reject);

            // --- PDF Content ---

            // Header / Title
            doc.fontSize(24).text(data.title, { align: 'center' });
            doc.moveDown();

            // Date
            doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`, { align: 'right' });
            doc.moveDown(2);

            // User Details
            doc.fontSize(14).text(`Prepared For: ${data.userName}`);
            doc.moveDown();

            // Main Content / Details
            doc.fontSize(12).text(data.details, {
                align: 'justify',
                lineGap: 5
            });
            doc.moveDown(3);

            // Table / Sample Content
            // Draw a basic table header
            doc.rect(50, doc.y, 495, 20).fillAndStroke('#f0f0f0', '#000');
            doc.fillColor('#000').text('Sample Data Table', 60, doc.y - 15, { align: 'left' });
            doc.moveDown(2);

            // Table Rows
            doc.text('Row 1: Generated dynamically from Express API.', 60, doc.y);
            doc.moveDown();
            doc.text('Row 2: Contains cryptographic signature at the file level.', 60, doc.y);
            doc.moveDown(4);

            // --- Visible Signature Box ---
            const signatureY = doc.y;
            // Draw rectangle for signature box
            doc.rect(50, signatureY, 250, 80).stroke();
            doc.fontSize(10);
            
            // Text inside signature box
            doc.text('Digitally Signed By', 60, signatureY + 10);
            doc.text(`Authority: System Auto Signer`, 60, signatureY + 30);
            doc.text(`Date: ${new Date().toISOString()}`, 60, signatureY + 50);

            // Footer
            const bottomPosition = doc.page.height - 50;
            doc.text('Page 1 of 1', 50, bottomPosition, { align: 'center' });

            // Finalize document (triggers the 'end' event)
            doc.end();

        } catch (error) {
            reject(error);
        }
    });
};
