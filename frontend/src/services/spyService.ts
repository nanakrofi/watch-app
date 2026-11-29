import axios, { type AxiosInstance } from "axios";
import type { SpyItem } from "../types/SpyItem";

interface SpyItemResponse {
  result: SpyItem | null;
}

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 5000,
});

export const getSpyItem = async (): Promise<SpyItem | null> => {
  const response = await api.get<SpyItemResponse>("/watchItems");
  return response.data.result;
};
