import { Alert, Button, Empty, Space, Typography } from "antd";
import { Link } from "react-router-dom";
import { useCategoriesQuery } from "shared/api";
import { Spinner } from "shared/ui";

const { Title, Paragraph } = Typography;

export function HomePage() {
  const {
    data: categories,
    isPending,
    isLoadingError,
    refetch,
  } = useCategoriesQuery();

  return (
    <div>
      <Title>Grocery Store</Title>
      <Paragraph>
        В этом демо-магазине можно выбрать продукты, собрать корзину и оформить
        пробный заказ. Для оформления используйте вымышленные данные.
      </Paragraph>
      <Title level={2}>Категории товаров</Title>
      {isPending && <Spinner />}
      {isLoadingError && (
        <Alert
          type="error"
          showIcon
          title="Не удалось загрузить категории"
          action={<Button onClick={() => refetch()}>Повторить</Button>}
        />
      )}
      {categories?.length === 0 && <Empty description="Категорий пока нет" />}
      <Space wrap size="large">
        {categories?.map(({ id, name }) => (
          <Link key={id} to={`/products?category=${id}`}>
            {name}
          </Link>
        ))}
      </Space>
    </div>
  );
}
