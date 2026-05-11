# Invoice Generation System

A web-based invoice generation system built for the SE Intern Assignment. Users can create invoices, validate required fields, manage dynamic line items, preview totals live, save drafts, load/delete saved invoices, and print or save the invoice as a PDF through the browser print dialog.

## Tech Stack

- MongoDB + Mongoose for invoice persistence
- Express.js and Node.js REST API
- React with functional components and hooks
- Vite for the frontend dev server
- CSS print stylesheet for PDF/print export
- localStorage draft persistence as a fallback convenience

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Optional: copy environment files and configure MongoDB:

```bash
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

3. Start both apps:

```bash
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend API runs on `http://localhost:4000`.

The backend will use MongoDB when `MONGODB_URI` is configured. By default this project uses the separate database `invoice_generation_app`, so it does not mix with other local projects such as `psms_gd`. If MongoDB is not available, it falls back to in-memory storage so the app remains runnable for review.

## Features

- Biller, client, invoice metadata, tax, discount, notes, and line item form sections
- Add/remove line items dynamically
- Real-time subtotal, tax, discount, and final total calculations
- Client-side and server-side validation
- Saved invoice list with load and delete actions
- Browser print dialog for PDF export
- Responsive layout for desktop and mobile

## Screenshots

![Desktop invoice form and live preview](docs/screenshots/form-preview.png)

![Mobile invoice workflow](docs/screenshots/mobile.png)

## Known Limitations

- Browser print is used for PDF export instead of a custom PDF rendering library.
- In-memory backend storage is temporary and resets when MongoDB is not configured.

## Future Improvements

- Add authentication for multiple users.
- Add company logos and currency selection.
- Add direct PDF download using a dedicated PDF generation library.
