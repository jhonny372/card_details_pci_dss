import React, { useState } from "react";
import { luhnCheck, validateExpiry, validateCVV } from "../utils/validation";
import { submitCard } from "../services/api";

const CardForm = ({ onCardSaved }) => {
  const [cardholderName, setCardholderName] = useState("");
  const [pan, setPan] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [errors, setErrors] = useState({});

  const maskInput = (value, type) => {
    if (type === "pan") {
      return value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
    }
    return value;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!cardholderName) newErrors.cardholderName = "Required";
    if (!luhnCheck(pan.replace(/\s/g, ""))) newErrors.pan = "Invalid card number";
    if (!validateExpiry(expiry)) newErrors.expiry = "Invalid expiry";
    if (!validateCVV(cvv)) newErrors.cvv = "Invalid CVV";
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;
    try {
      await submitCard({ cardholderName, pan: pan.replace(/\s/g, ""), expiry, cvv });
      setCardholderName(""); setPan(""); setExpiry(""); setCvv("");
      onCardSaved && onCardSaved();
    } catch (err) {
      setErrors({ submit: "Failed to save card" });
    }
  };

  return (
    <form onSubmit={handleSubmit} autoComplete="off">
      <div>
        <label>Cardholder Name</label>
        <input type="text" value={cardholderName} onChange={e => setCardholderName(e.target.value)} required />
        {errors.cardholderName && <span>{errors.cardholderName}</span>}
      </div>
      <div>
        <label>Card Number</label>
        <input type="text" value={maskInput(pan, "pan")} onChange={e => setPan(e.target.value)} maxLength={19} inputMode="numeric" required />
        {errors.pan && <span>{errors.pan}</span>}
      </div>
      <div>
        <label>Expiry (MM/YY)</label>
        <input type="text" value={expiry} onChange={e => setExpiry(e.target.value)} maxLength={5} placeholder="MM/YY" required />
        {errors.expiry && <span>{errors.expiry}</span>}
      </div>
      <div>
        <label>CVV</label>
        <input type="password" value={cvv} onChange={e => setCvv(e.target.value)} maxLength={4} inputMode="numeric" required />
        {errors.cvv && <span>{errors.cvv}</span>}
      </div>
      <button type="submit">Save Card</button>
      {errors.submit && <span>{errors.submit}</span>}
    </form>
  );
};

export default CardForm;
