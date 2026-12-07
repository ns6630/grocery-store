import {
  MinusSquareOutlined,
  PlusSquareOutlined,
  CloseSquareOutlined,
} from "@ant-design/icons";
import { Button, Typography } from "antd";
import React from "react";
import { useShallow } from "zustand/react/shallow";
import { model as productModel } from "entities/product";
import { types } from "shared/api";

const { Text } = Typography;

interface ProductActionsProps {
  product: types.Product;
}

export const useProductActions = ({
  product,
}: ProductActionsProps): React.ReactNode[] => {
  const { current, incrementProduct, decrementProduct, removeProduct } =
    productModel.useShoppingCart(
      useShallow((state) => ({
        current: state.cart[product.id],
        incrementProduct: state.incrementProduct,
        decrementProduct: state.decrementProduct,
        removeProduct: state.removeProduct,
      })),
    );

  if (current) {
    return [
      <Button
        key={"decrement"}
        type="text"
        size="small"
        aria-label={`Уменьшить количество ${product.name}`}
        icon={<MinusSquareOutlined />}
        onClick={() => decrementProduct(product)}
      />,
      <Text key={"count"}>{current.count}</Text>,
      <Button
        key={"increment"}
        type="text"
        size="small"
        aria-label={`Увеличить количество ${product.name}`}
        icon={<PlusSquareOutlined />}
        onClick={() => incrementProduct(product)}
      />,
      <Button
        key={"remove"}
        type="text"
        size="small"
        aria-label={`Удалить ${product.name} из корзины`}
        icon={<CloseSquareOutlined />}
        onClick={() => removeProduct(product.id)}
      />,
    ];
  }
  return [
    <Button key={"add"} onClick={() => incrementProduct(product)} size="small">
      В корзину
    </Button>,
  ];
};
