import axios, { type AxiosInstance } from "axios";
import type { SpyItem } from "../types/SpyItem";

interface SpyItemResponse {
  result: SpyItem | null;
}

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 5000,
});

export const getSpyItemPreview = async (
  url: string,
): Promise<SpyItem | null> => {
  const response = await api.post<SpyItemResponse>("/spyItems/preview", {
    url,
  });
  return response.data.result;
};
