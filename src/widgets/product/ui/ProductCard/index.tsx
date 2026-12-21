import { useProductActions } from "features/product";
import { Product } from "entities/product";
import { types } from "shared/api";

interface ProductCardProps {
  product: types.Product;
  mockImg: string;
}

export function ProductCard({ product, mockImg }: ProductCardProps) {
  const actions = useProductActions({ product });
  return <Product mockImg={mockImg} product={product} actions={actions} />;
}
