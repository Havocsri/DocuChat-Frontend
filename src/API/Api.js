import axios from "axios";

const API = axios.create({
  baseURL: "https://docuchat-ai-app.onrender.com/api ",
});

export default API;