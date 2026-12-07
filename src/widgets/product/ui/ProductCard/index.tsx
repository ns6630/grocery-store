import { useProductActions } from "features/product";
import { useCategoryBySearchParam } from "entities/category";
import { Product } from "entities/product";
import { types } from "shared/api";

interface ProductCardProps {
  product: types.Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const category = useCategoryBySearchParam();
  const actions = useProductActions({ product });
  return (
    <Product
      mockImg={category?.productPlaceholder}
      product={product}
      actions={actions}
    />
  );
}
