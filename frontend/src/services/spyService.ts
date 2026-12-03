import axios, { type AxiosInstance } from "axios";
import type { SpyItem } from "../types/SpyItem";

interface SpyItemResponse {
  result: SpyItem | null;
}

interface SpyItemsResponse {
  result: SpyItem[] | null;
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

export const getSpyItem = async (id: string): Promise<SpyItem | null> => {
  const response = await api.get<SpyItemResponse>(`/spyItems/${id}`);
  return response.data.result;
};

export const getSpyItems = async (): Promise<SpyItem[] | null> => {
  const response = await api.get<SpyItemsResponse>("/spyItems");
  console.log(response.data.result);
  return response.data.result;
};
