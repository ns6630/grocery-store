import { useMutation, useQuery } from "@tanstack/react-query";
import { App } from "antd";
import { fetchCategories } from "./categories";
import { createOrder } from "./orders";
import { fetchProducts } from "./products";

export const useCategoriesQuery = () => {
  return useQuery({
    queryFn: () => fetchCategories(),
    queryKey: ["categories"],
    staleTime: 1000 * 60,
  });
};

export const useProductsQuery = (categoryId?: number) => {
  return useQuery({
    queryFn: () => fetchProducts(categoryId),
    queryKey: ["products", categoryId],
    staleTime: 1000 * 60,
  });
};

export const useCreateOrder = () => {
  const { notification } = App.useApp();

  return useMutation({
    mutationFn: createOrder,
    mutationKey: ["orders", "create"],
    onSuccess: () => {
      notification.success({
        message: `Заказ принят!`,
      });
    },
    onError: (error) => {
      notification.error({
        message: "Не удалось оформить заказ",
        description: error.message,
      });
    },
  });
};
