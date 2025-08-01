import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:3001/api", // Updated for Django backend
  headers: {
    "Content-Type": "application/json",
  },
});

export const submitCard = (cardData) => instance.post("/cards/", cardData);
export const getCards = () => instance.get("/cards/");
