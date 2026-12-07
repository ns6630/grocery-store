import {
  CloseSquareOutlined,
  MinusSquareOutlined,
  PlusSquareOutlined,
} from "@ant-design/icons";
import { Button, Space } from "antd";
import { useShallow } from "zustand/esm/react/shallow";
import { model as productModel } from "entities/product";
import { types } from "shared/api";

interface CartProductActionsProps {
  product: types.Product;
}

export function CartProductActions({ product }: CartProductActionsProps) {
  const { incrementProduct, decrementProduct, removeProduct } =
    productModel.useShoppingCart(
      useShallow((state) => ({
        incrementProduct: state.incrementProduct,
        decrementProduct: state.decrementProduct,
        removeProduct: state.removeProduct,
      })),
    );

  return (
    <Space size="middle">
      <Button
        icon={<MinusSquareOutlined />}
        onClick={() => decrementProduct(product)}
      />
      <Button
        icon={<PlusSquareOutlined />}
        onClick={() => incrementProduct(product)}
      />
      <Button
        icon={<CloseSquareOutlined />}
        onClick={() => removeProduct(product.id)}
      />
    </Space>
  );
}
