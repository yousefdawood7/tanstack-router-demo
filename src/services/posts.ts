import { tryCatchAsync } from "@yd7/try-catch";
import { isAxiosError } from "axios";
import { toast } from "react-hot-toast";
import { apiClient } from "../lib/api";

type Product = {
  id: string;
  title: string;
  description: string;
  category: string;
};

export async function getAllPosts() {
  const { data, error } = await tryCatchAsync(() =>
    apiClient.get<Product[]>("/products"),
  );

  if (!error) return data.data;

  if (isAxiosError(error)) {
    toast.error(error.message);
    return [];
  }

  toast.error("Something went wrong");
  return [];
}
