import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const CARDLIB_URL = "http://localhost:3001/api/cardlib.js";
const CARDLIB_SRI = "sha384-gEIvn6m0XYAOncSIsax0nnn/iZOAtxoBFhlSy1jHfqU4COgYeQL0DNzzdf33nx9x";

const App = () => {
  const iframeRef = useRef(null);
  const [cards, setCards] = useState([]);
  const [form, setForm] = useState({
    cardholderName: "",
    pan: "",
    expiry: "",
    cvv: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    window.addEventListener("message", (event) => {
      console.log("[Main] Received message from iframe:", event.data);
      if (event.data && event.data.type === "CARDS_LIST") {
        setCards(event.data.cards);
      }
      if (event.data && event.data.type === "CARD_SAVED") {
        setError("");
        fetchCards();
      }
      if (event.data && event.data.type === "CARD_ERROR") {
        setError(event.data.error);
      }
    });
    console.log("[Main] Sending GET_CARDS to iframe");
    fetchCards();
    // eslint-disable-next-line
  }, []);

  const fetchCards = () => {
    console.log("[Main] fetchCards: posting GET_CARDS to iframe");
    iframeRef.current.contentWindow.postMessage({ type: "GET_CARDS" }, "*");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("[Main] handleSubmit: posting POST_CARD to iframe", form);
    iframeRef.current.contentWindow.postMessage(
      { type: "POST_CARD", card: form },
      "*"
    );
  };

  return (
    <div className="app-container">
      <h1>PCI DSS-Compliant Card Details (iframe)</h1>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          type="text"
          placeholder="Cardholder Name"
          value={form.cardholderName}
          onChange={(e) =>
            setForm({ ...form, cardholderName: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Card Number"
          value={form.pan}
          onChange={(e) => setForm({ ...form, pan: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Expiry (MM/YY)"
          value={form.expiry}
          onChange={(e) => setForm({ ...form, expiry: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="CVV"
          value={form.cvv}
          onChange={(e) => setForm({ ...form, cvv: e.target.value })}
          required
        />
        <button type="submit">Save Card</button>
      </form>
      {error && <div className="error">{error}</div>}
      <h2>Saved Cards</h2>
      <ul>
        {cards.map((card, idx) => (
          <li key={idx}>
            <div>{card.cardholderName}</div>
            <div>{card.maskedPan}</div>
            <div>{card.expiry}</div>
          </li>
        ))}
      </ul>
      <iframe
        ref={iframeRef}
        title="CardLibIframe"
        srcDoc={`<script src='${CARDLIB_URL}' integrity='${CARDLIB_SRI}' crossorigin='anonymous'></script>`}
        className="hidden-iframe"
      />
    </div>
  );
};

export default App;
