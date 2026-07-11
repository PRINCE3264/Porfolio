import axios from "axios";

const API = axios.create({
  baseURL: "https://porfolio-wwff.onrender.com/api",
});

export default API;