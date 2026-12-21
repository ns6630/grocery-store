import { Alert, Button, Col, Empty, Row } from "antd";
import { types, useProductsQuery } from "shared/api";
import { Spinner } from "shared/ui";
import { ProductCard } from "../ProductCard";

interface ProductListProps {
  category: types.Category;
}

export function ProductList({ category }: ProductListProps) {
  const {
    data: products,
    isPending,
    isLoadingError,
    refetch,
  } = useProductsQuery(category.id);

  if (isPending) {
    return <Spinner />;
  }

  if (isLoadingError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Не удалось загрузить товары"
        action={<Button onClick={() => refetch()}>Повторить</Button>}
      />
    );
  }

  if (!products.length) {
    return <Empty description="В этой категории пока нет товаров" />;
  }

  return (
    <Row gutter={[16, 16]}>
      {products.map((product) => (
        <Col xs={24} sm={12} md={8} lg={6} xxl={4} key={product.id}>
          <ProductCard
            product={product}
            mockImg={category.productPlaceholder}
          />
        </Col>
      ))}
    </Row>
  );
}
