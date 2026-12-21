import { useSearchParams } from "react-router-dom";
import { useCategoriesQuery } from "shared/api";

export const useCategoryBySearchParam = () => {
  const [params] = useSearchParams();
  const {
    data: categories,
    isPending,
    isLoadingError,
    refetch,
  } = useCategoriesQuery();
  const categoryId = params.get("category");
  const category = categories?.find(
    (category) => String(category.id) === categoryId,
  );
  return { category, isPending, isLoadingError, refetch };
};
