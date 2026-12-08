import {
  useMutation,
  UseMutationOptions,
  useQuery,
} from "@tanstack/react-query";
import { fetchCategories } from "./categories";
import { createOrder } from "./orders";
import { fetchProducts } from "./products";
import { CreatedOrder, Order } from "./types";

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

type CreateOrderMutationOptions = Pick<
  UseMutationOptions<CreatedOrder, Error, Order>,
  "onSuccess" | "onError"
>;

export const useCreateOrderMutation = (
  options?: CreateOrderMutationOptions,
) => {
  return useMutation({
    mutationFn: createOrder,
    mutationKey: ["orders", "create"],
    ...options,
  });
};
