import { supabase } from "./supabase";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const getHeaders = async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session?.access_token}`,
  };
};

export const api = {
  get: async (path) => {
    const headers = await getHeaders();
    const res = await fetch(`${BASE_URL}${path}`, { headers });
    return res.json();
  },
  post: async (path, body) => {
    const headers = await getHeaders();
    const res = await fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
    return res.json();
  },
  put: async (path, body) => {
    const headers = await getHeaders();
    const res = await fetch(`${BASE_URL}${path}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(body),
    });
    return res.json();
  },
  delete: async (path) => {
    const headers = await getHeaders();
    const res = await fetch(`${BASE_URL}${path}`, {
      method: "DELETE",
      headers,
    });
    return res.json();
  },
};
