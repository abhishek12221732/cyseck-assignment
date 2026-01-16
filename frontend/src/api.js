import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000", 
});

export const requestOtp = (phone) =>
  API.post("/auth/request-otp", { phone });

export const verifyOtp = (phone, otp) =>
  API.post("/auth/verify-otp", { phone, otp });

export const getMe = (token) =>
  API.get("/auth/me", { headers: { Authorization: token } });