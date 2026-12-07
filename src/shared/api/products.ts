import { BASE_URL } from "./constants";
import { Product } from "./types";
import { fakeNetwork } from "./utils";

export const fetchProducts = async (
  categoryId?: number,
): Promise<Product[]> => {
  if (!categoryId) {
    return [];
  }
  await fakeNetwork();
  const response = await fetch(`${BASE_URL}/products?category=${categoryId}`);
  if (!response.ok) {
    throw new Error("Не удалось получить список продуктов");
  }
  return response.json();
};
