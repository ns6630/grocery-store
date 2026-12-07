import { useSearchParams } from "react-router-dom";
import { useCategoriesQuery } from "shared/api";

export const useCategoryBySearchParam = () => {
  const [params] = useSearchParams();
  const { data: categories } = useCategoriesQuery();
  const categoryId = params.get("category");
  return categories?.find((category) => String(category.id) === categoryId);
};
