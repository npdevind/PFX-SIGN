# Node.js PDF Generator & Digital Signer

A complete Node.js project for generating PDF documents dynamically and digitally signing them using a `.pfx` certificate.

## Features
- Dynamically generates PDFs using `pdfkit`.
- Adds a visible digital signature placeholder box to the document.
- Cryptographically signs the document using `node-signpdf` to make the signature valid in Adobe Reader.
- Saves the signed PDF automatically to an output folder.
- Ready-to-use Express API endpoint.
- Production-ready folder structure with separated routes, controllers, and services.
- Clean error handling.

## Project Structure
```text
project-root/
├── cert/                   # Place your certificate.pfx here
├── output/                 # Generated and signed PDFs are saved here
├── src/
│   ├── app.js              # Express application entry point
│   ├── routes/             # API routes definition
│   ├── controllers/        # Request handling logic
│   ├── services/           # Business logic (PDF generation, signing)
│   └── utils/              # Helper functions (directory creation)
├── .env                    # Environment variables
├── package.json
└── README.md
```

## Setup Instructions

1. **Install Dependencies**
   Navigate to this project folder and run:
   ```bash
   npm install
   ```

2. **Add Certificate**
   Place your `.pfx` certificate file in the `cert/` directory and name it exactly `certificate.pfx`.

3. **Configure Environment Variables**
   Open the `.env` file and set your certificate's password:
   ```env
   PORT=5000
   PFX_PASSWORD=your_certificate_password_here
   ```

4. **Start the Server**
   To start the server with auto-reload (development mode):
   ```bash
   npm run dev
   ```
   Or to start it normally:
   ```bash
   npm start
   ```

## API Endpoint Usage

**Endpoint:** `POST /api/generate-pdf`

**Headers:**
`Content-Type: application/json`

**Sample Request Body:**
```json
{
  "title": "Confidential Agreement",
  "userName": "Alice Smith",
  "details": "This document outlines the terms and conditions. It will be digitally signed using the provided PFX certificate."
}
```

**Testing with Postman:**
1. Method: `POST`
2. URL: `http://localhost:5000/api/generate-pdf`
3. Body: `raw` -> `JSON`
4. Paste the sample JSON above.
5. Click "Send" and click "Save Response -> Save to a file" to view the downloaded `.pdf` file.

**Testing with cURL:**
```bash
curl -X POST http://localhost:5000/api/generate-pdf \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Sample Contract\", \"userName\":\"Bob Builder\"}" \
  --output signed_document.pdf
```

## Assets and Optional Enhancements
- Add your company logo to the `pdfGenerator.js` by placing an `assets/logo.png` and using `doc.image()`.
- Register custom fonts for regional languages using `doc.registerFont()`.
