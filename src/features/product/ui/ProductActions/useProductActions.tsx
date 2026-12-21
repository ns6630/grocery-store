import {
  CloseSquareOutlined,
  MinusSquareOutlined,
  PlusSquareOutlined,
} from "@ant-design/icons";
import { Button, Typography } from "antd";
import React from "react";
import { useShallow } from "zustand/react/shallow";
import { model as cartModel } from "entities/cart";
import { types, useIsCreatingOrder } from "shared/api";

const { Text } = Typography;

interface ProductActionsProps {
  product: types.Product;
}

export const useProductActions = ({
  product,
}: ProductActionsProps): React.ReactNode[] => {
  const { current, incrementProduct, decrementProduct, removeProduct } =
    cartModel.useShoppingCart(
      useShallow((state) => ({
        current: state.cart[product.id],
        incrementProduct: state.incrementProduct,
        decrementProduct: state.decrementProduct,
        removeProduct: state.removeProduct,
      })),
    );

  const isCreatingOrder = useIsCreatingOrder();

  if (current) {
    return [
      <Button
        key={"decrement"}
        type="text"
        size="small"
        aria-label={`Уменьшить количество ${product.name}`}
        disabled={isCreatingOrder}
        icon={<MinusSquareOutlined />}
        onClick={() => decrementProduct(product)}
      />,
      <Text key={"count"}>{current.count}</Text>,
      <Button
        key={"increment"}
        type="text"
        size="small"
        aria-label={`Увеличить количество ${product.name}`}
        disabled={isCreatingOrder}
        icon={<PlusSquareOutlined />}
        onClick={() => incrementProduct(product)}
      />,
      <Button
        key={"remove"}
        type="text"
        size="small"
        aria-label={`Удалить ${product.name} из корзины`}
        disabled={isCreatingOrder}
        icon={<CloseSquareOutlined />}
        onClick={() => removeProduct(product.id)}
      />,
    ];
  }
  return [
    <Button
      key={"add"}
      disabled={isCreatingOrder}
      onClick={() => incrementProduct(product)}
      size="small"
    >
      В корзину
    </Button>,
  ];
};
