
# PCI DSS-Compliant Card Details App

This React.js application collects, transmits, and displays credit card data with PCI DSS compliance and modern security practices. It uses a Django REST Framework backend. Content Security Policy (CSP) is enforced via a meta tag in `index.html` for local/dev, and Subresource Integrity (SRI) is used for external scripts. HTTPS is not required for local development, but is strongly recommended for production.

## Features
- Card input form with validation and masking
- Real-time Luhn check for PAN
- Secure API communication (Axios)
- Card list view with masked PAN
- No sensitive data stored in browser storage
- Content Security Policy (CSP) enforced via meta tag in `index.html` (local/dev)
- Subresource Integrity (SRI) for external scripts (e.g., cardlib.js)
- TailwindCSS for styling
- ESLint and Prettier for code quality

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Backend (Django):
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py runserver 3001
   ```

## Security
- In development, CSP is enforced via a `<meta http-equiv="Content-Security-Policy">` tag in `index.html`.
- In production, set CSP via HTTP headers (e.g., in Nginx) for full security. The meta tag is not sufficient for all directives (e.g., `frame-ancestors`).
- SRI hashes are generated for `cardlib.js` and included in the React app. If you change `cardlib.js`, regenerate the SRI hash and update it in the frontend and CSP.
- No logging or storage of full PAN/CVV
- Only trusted scripts loaded
- HTTPS is **not required for local development**, but is strongly recommended for production deployments.

## Folder Structure
- `src/components`: CardForm, CardList
- `src/services`: API layer
- `src/utils`: Validation and masking

## Development
- Lint: `npm run lint`
- Format: `npm run format`

## Future Enhancements
- Integrate backend tokenization
- Add authentication and secure sessions
- Role-based access for card viewers
