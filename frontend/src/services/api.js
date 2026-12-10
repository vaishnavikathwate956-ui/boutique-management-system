
import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "https://boutique-management-system-production-15d8f0bd.up.railway.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
