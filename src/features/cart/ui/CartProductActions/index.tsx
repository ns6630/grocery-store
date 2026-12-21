import {
  CloseSquareOutlined,
  MinusSquareOutlined,
  PlusSquareOutlined,
} from "@ant-design/icons";
import { Button, Space } from "antd";
import { useShallow } from "zustand/react/shallow";
import { model as cartModel } from "entities/cart";
import { types } from "shared/api";

interface CartProductActionsProps {
  product: types.Product;
}

export function CartProductActions({ product }: CartProductActionsProps) {
  const { incrementProduct, decrementProduct, removeProduct } =
    cartModel.useShoppingCart(
      useShallow((state) => ({
        incrementProduct: state.incrementProduct,
        decrementProduct: state.decrementProduct,
        removeProduct: state.removeProduct,
      })),
    );

  return (
    <Space size="middle">
      <Button
        aria-label={`Уменьшить количество ${product.name}`}
        icon={<MinusSquareOutlined />}
        onClick={() => decrementProduct(product)}
      />
      <Button
        aria-label={`Увеличить количество ${product.name}`}
        icon={<PlusSquareOutlined />}
        onClick={() => incrementProduct(product)}
      />
      <Button
        aria-label={`Удалить ${product.name} из корзины`}
        icon={<CloseSquareOutlined />}
        onClick={() => removeProduct(product.id)}
      />
    </Space>
  );
}
