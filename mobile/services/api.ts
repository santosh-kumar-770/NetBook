import axios from "axios";

export const api = axios.create({
  baseURL: "http://10.209.7.219:8000/api",
  timeout: 10000,
});