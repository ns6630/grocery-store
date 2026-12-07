import { App, Col, Row } from "antd";
import { useEffect } from "react";
import { useCategoryBySearchParam } from "entities/category";
import { useProductsQuery } from "shared/api";
import { Spinner } from "shared/ui";
import { ProductCard } from "../ProductCard";

export function ProductList() {
  const category = useCategoryBySearchParam();
  const { data: products, error, isLoading } = useProductsQuery(category?.id);
  const { notification } = App.useApp();

  useEffect(() => {
    if (error) {
      notification.error({ message: error.message });
    }
  }, [error, notification]);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <Row gutter={[16, 16]}>
      {products?.map((product) => (
        <Col span={4} key={product.id}>
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
}
