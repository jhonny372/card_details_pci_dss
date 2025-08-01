import React, { useEffect, useState } from "react";
import { getCards } from "../services/api";
import { maskCardNumber } from "../utils/masking";

const CardList = () => {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    const fetchCards = async () => {
      const res = await getCards();
      setCards(res.data);
    };
    fetchCards();
  }, []);

  return (
    <div>
      <h2>Saved Cards</h2>
      <ul>
        {cards.map((card, idx) => (
          <li key={idx}>
            <div>{card.cardholderName}</div>
            <div>{card.maskedPan || maskCardNumber(card.pan)}</div>
            <div>{card.expiry}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CardList;
