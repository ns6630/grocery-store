import { BASE_URL } from "./constants";
import type { CreatedOrder, Order } from "./types";
import { fakeNetwork } from "./utils";

export const createOrder = async (order: Order): Promise<CreatedOrder> => {
  await fakeNetwork();
  const response = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    body: JSON.stringify(order),
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    throw new Error(`Не удалось создать заказ (${response.status})`);
  }
  return response.json();
};
