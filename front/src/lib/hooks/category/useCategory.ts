import { useQuery } from "@tanstack/react-query";
import agent from "../../api/axios";
import type { Category } from "../../types/types";

export const useCategory = (categoryId?: string) => {
  
  const {
    data: categories,
    isLoading: loadingCategories,
    isError: errorLoadingCategories,
  } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await agent.get("/category");
      return response.data;
    },
  });

  const {
    data: category,
    isLoading: loadingCategory,
    isError: errorLoadingCategory,
  } = useQuery<Category>({
    queryKey: ["category", categoryId],
    queryFn: async () => {
      const response = await agent.get(`/category/${categoryId}`);
      return response.data;
    },
    enabled: !!categoryId,
  });

  return {
    categories,
    loadingCategories,
    errorLoadingCategories,

    category,
    loadingCategory,
    errorLoadingCategory,
  };
};
