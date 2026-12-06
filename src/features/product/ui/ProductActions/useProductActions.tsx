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
      <MinusSquareOutlined onClick={() => decrementProduct(product)} />,
      <Text>{current.count}</Text>,
      <PlusSquareOutlined onClick={() => incrementProduct(product)} />,
      <CloseSquareOutlined onClick={() => removeProduct(product.id)} />,
    ];
  }
  return [
    <Button onClick={() => incrementProduct(product)} size="small">
      В корзину
    </Button>,
  ];
};
