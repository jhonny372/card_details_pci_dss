# PCI DSS-Compliant Card Details App

This React.js application collects, transmits, and displays credit card data with PCI DSS compliance and modern security practices.

## Features
- Card input form with validation and masking
- Real-time Luhn check for PAN
- Secure API communication (Axios)
- Card list view with masked PAN
- No sensitive data stored in browser storage
- Content Security Policy (CSP) enforced
- Subresource Integrity (SRI) ready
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

## Security
- All API requests use HTTPS
- CSP meta tag included in `index.html`
- No logging or storage of full PAN/CVV
- Only trusted scripts loaded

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
