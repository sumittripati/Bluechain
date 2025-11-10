import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import CryptoJS from "crypto-js";

const AES_SECRET_KEY = import.meta.env.VITE_AES_SECRET_KEY;

if (!AES_SECRET_KEY) {
  console.warn("Warning: AES secret key is missing in environment variables.");
  // Optional: throw error to prevent app from running insecurely
  // throw new Error("AES secret key is required for encryption.");
}

export const rtkBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = getState().global.token;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    headers.set("Content-Type", "application/json");
    headers.set("ngrok-skip-browser-warning", "true");
    
    return headers;
  },
});

const encryptPayload = (data) => {
  const ciphertext = CryptoJS.AES.encrypt(
    JSON.stringify(data),
    AES_SECRET_KEY
  ).toString();
  return JSON.stringify({ data: ciphertext });
};

export const rtkBaseQueryWithEncryption = async (args, api, extraOptions) => {
  let modifiedArgs = { ...args }; 

  if (args?.body) {
    modifiedArgs.body = encryptPayload(args.body);
  }

  if (!modifiedArgs.headers) {
    modifiedArgs.headers = new Headers({ "Content-Type": "application/json" });
  }

  return rtkBaseQuery(modifiedArgs, api, extraOptions);
};
