import { Alert, Button, Divider, Empty } from "antd";
import { Link } from "react-router-dom";
import { ProductList } from "widgets/product";
import { useCategoryBySearchParam } from "entities/category";
import { Spinner } from "shared/ui";
import { Title } from "../Title";

export function ProductPage() {
  const { category, isPending, isLoadingError, refetch } =
    useCategoryBySearchParam();

  if (isPending) {
    return <Spinner />;
  }

  if (isLoadingError) {
    return (
      <Alert
        type="error"
        showIcon
        title="Не удалось загрузить категории"
        action={<Button onClick={() => refetch()}>Повторить</Button>}
      />
    );
  }

  if (!category) {
    return (
      <Empty description="Категория не выбрана или не найдена">
        <Link to="/">Выбрать категорию</Link>
      </Empty>
    );
  }

  return (
    <div>
      <Title categoryName={category.name} />
      <Divider />
      <ProductList category={category} />
    </div>
  );
}
