import { App } from "antd";
import { useCreateOrderMutation } from "shared/api";

export const useCreateOrder = () => {
  const { notification } = App.useApp();
  return useCreateOrderMutation({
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
