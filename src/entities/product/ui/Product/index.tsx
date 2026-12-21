import { Card } from "antd";
import React from "react";
import { types } from "shared/api";
import "./styles.scss";

const { Meta } = Card;

interface ProductProps {
  actions: React.ReactNode[];
  mockImg?: string;
  product: types.Product;
}

export function Product({
  mockImg = "no-image.png",
  product,
  actions,
}: ProductProps) {
  return (
    <Card
      className="product"
      cover={<img alt="" src={product.img || mockImg} />}
      actions={actions}
    >
      <Meta
        title={product.name}
        description={`Цена ${product.price} ₽ за ${product.unit}`}
      />
    </Card>
  );
}
