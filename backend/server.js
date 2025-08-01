import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

const app = express();
app.use(helmet());
app.use(cors({ origin: 'http://localhost:5174', credentials: true }));
app.use(express.json());

let cards = [
  {
    cardholderName: 'John Doe',
    maskedPan: '**** **** **** 4242',
    expiry: '12/26',
  },
];

app.post('/cards', (req, res) => {
  // Never log or persist full PAN or CVV
  const { cardholderName, pan, expiry, cvv } = req.body;
  if (!cardholderName || !pan || !expiry || !cvv) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  // Mask PAN for storage
  const maskedPan = `**** **** **** ${pan.slice(-4)}`;
  cards.push({ cardholderName, maskedPan, expiry });
  console.log('Received card:', { cardholderName, maskedPan, expiry });
  res.status(200).json({ message: 'Card saved successfully' });
});

app.get('/cards', (req, res) => {
  res.json(cards);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
