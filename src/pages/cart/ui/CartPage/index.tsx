import { Divider, Typography } from "antd";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";
import { Cart } from "widgets/cart";
import { CartForm } from "features/cart";
import { model as productModel } from "entities/product";
import { useCreateOrder } from "shared/api";
import "./styles.scss";

const { Title: AntTitle } = Typography;

export function CartPage() {
  const { cart, clearCart } = productModel.useShoppingCart(
    useShallow((state) => ({
      cart: state.cart,
      clearCart: state.clearCart,
    })),
  );
  const {
    data: order,
    isSuccess,
    isPending,
    mutate: create,
  } = useCreateOrder();
  const navigate = useNavigate();

  useEffect(() => {
    const redirectToHome = () => navigate("/");
    let timerId: ReturnType<typeof setTimeout> | undefined;
    if (isSuccess) {
      clearCart();
      timerId = setTimeout(() => {
        redirectToHome();
      }, 7000);
    }
    return () => {
      clearTimeout(timerId);
    };
  }, [isSuccess, navigate, clearCart]);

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
              isSubmitDisabled={isSuccess || isPending}
            />
          )}
        </>
      )}
    </div>
  );
}
