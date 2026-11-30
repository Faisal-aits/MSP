# MSP Website (Modern Specialties for Projects)
React 18 + Vite + Tailwind + Framer Motion + Lenis.
## Frontend
cd frontend && npm install && npm run build   # outputs frontend/dist and frontend/dist.zip
Upload the contents of dist.zip to cPanel public_html/ (includes .htaccess for SPA routing).
## Backend (contact form)
cd backend && npm install && node server.js   # edit .env SMTP settings first
In production, host the API (Node app in cPanel) and proxy /api to it.
## Placeholders
All [bracketed] text, logos, photos, brand list, addresses, CR/VAT numbers are placeholders from the copy deck.
