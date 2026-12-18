import { useQuery } from "@tanstack/react-query"
import agent from "../../api/axios"
import type { Category } from "../../types/types"


export const useCategory = () => {
    const { data: categories, isLoading: loadingCategories, isError: errorLoadingCategories } = useQuery<Category[]>({
        queryKey: ["category"],
        queryFn: async () => {
            const response = await agent.get("/category")
            return response.data
        }
    })

    return {
      categories,
      loadingCategories,
      errorLoadingCategories,
    };
}