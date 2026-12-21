import { App } from "antd";
import { model as cartModel } from "entities/cart";
import { useCreateOrderMutation } from "shared/api";

export const useCreateOrder = () => {
  const { notification } = App.useApp();

  return useCreateOrderMutation({
    onSuccess: () => {
      cartModel.useShoppingCart.getState().clearCart();

      notification.success({
        message: "Заказ принят!",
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
