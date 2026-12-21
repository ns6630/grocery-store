import { Divider, Typography } from "antd";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Cart } from "widgets/cart";
import { CartForm, useCreateOrder } from "features/cart";
import { model as cartModel } from "entities/cart";
import { useIsCreatingOrder } from "shared/api";
import "./styles.scss";

const { Title: AntTitle } = Typography;

export function CartPage() {
  const cart = cartModel.useShoppingCart((state) => state.cart);

  const { data: order, isSuccess, mutate: create } = useCreateOrder();

  const isCreatingOrder = useIsCreatingOrder();

  const navigate = useNavigate();

  useEffect(() => {
    if (!isSuccess) {
      return;
    }

    const timerId = setTimeout(() => {
      navigate("/");
    }, 7000);

    return () => {
      clearTimeout(timerId);
    };
  }, [isSuccess, navigate]);

  return (
    <div className="cart-page">
      <AntTitle>Корзина</AntTitle>
      <Divider />
      {isSuccess && (
        <AntTitle className="cart-page__congratulations" level={2}>
          {`Спасибо за заказ! Номер Вашего заказа: ${order.id}. Скоро с Вами свяжется наш оператор.`}
        </AntTitle>
      )}
      {!isSuccess && (
        <>
          <Cart />
          {Object.keys(cart).length > 0 && (
            <CartForm
              create={create}
              isSubmitDisabled={isSuccess || isCreatingOrder}
            />
          )}
        </>
      )}
    </div>
  );
}
